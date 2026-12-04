import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const WEB_DIR = path.resolve(__dirname, '..');
const REPO_ROOT = path.resolve(WEB_DIR, '..');
const COURSES_ROOT = path.join(REPO_ROOT, 'courses');

const TOP_LEVEL_LIST_RE = /^(?:[-*+]|\d+\.)\s+/;
const STUCK_DIGIT_RE = /^-\s+\d+[A-Z]/;

function extractYoutubeId(videoUrl, markdownEn) {
  const sources = [videoUrl || '', markdownEn || ''];
  for (const src of sources) {
    let m = src.match(/youtube-nocookie\.com\/embed\/([A-Za-z0-9_-]{6,})/);
    if (m) return m[1];
    m = src.match(/youtube\.com\/watch\?v=([A-Za-z0-9_-]{6,})/);
    if (m) return m[1];
    m = src.match(/youtu\.be\/([A-Za-z0-9_-]{6,})/);
    if (m) return m[1];
  }
  return null;
}

function cleanMarkdownForReader(md, hasYoutubePlayer) {
  if (!md) return '';
  let text = md.replace(/\r\n/g, '\n');
  if (hasYoutubePlayer) {
    text = text.replace(
      /(?:^|\n)###\s*Video\s*\n+\[Embedded:[^\]]*\]\(https:\/\/www\.youtube-nocookie\.com\/[^\)]+\)\s*\n*/gi,
      '\n'
    );
    text = text.replace(
      /(?:^|\n)\[Embedded:[^\]]*\]\(https:\/\/www\.youtube-nocookie\.com\/[^\)]+\)\s*\n*/gi,
      '\n'
    );
    text = text.replace(
      /(?:^|\n)\[Watch on YouTube[^\]]*\]\(https:\/\/www\.youtube\.com\/watch\?v=[^\)]+\)\s*\n*/gi,
      '\n'
    );
  }
  return text.trim();
}

function splitMarkdownBlocks(mdText) {
  if (!mdText || !mdText.trim()) return [];
  const lines = mdText.split('\n');
  const rawBlocks = [];
  let inCode = false;
  let buf = [];

  for (const ln of lines) {
    const trimmed = ln.trim();
    if (trimmed.startsWith('```')) {
      if (!inCode) {
        if (buf.length) {
          rawBlocks.push({ kind: 'prose', text: buf.join('\n').trim() });
          buf = [];
        }
        inCode = true;
        buf.push(ln);
      } else {
        buf.push(ln);
        rawBlocks.push({ kind: 'code', text: buf.join('\n') });
        buf = [];
        inCode = false;
      }
    } else if (inCode) {
      buf.push(ln);
    } else {
      if (!trimmed) {
        if (buf.length) {
          rawBlocks.push({ kind: 'prose', text: buf.join('\n').trim() });
          buf = [];
        }
      } else {
        buf.push(ln);
      }
    }
  }
  if (buf.length) {
    rawBlocks.push({ kind: inCode ? 'code' : 'prose', text: buf.join('\n').trim() });
  }

  const blocks = [];
  let idx = 0;
  for (const b of rawBlocks) {
    if (!b.text) continue;
    if (b.kind === 'code') {
      blocks.push({ id: `b-${idx++}`, type: 'code', en: b.text });
    } else if (b.text === '---' || b.text === '***' || b.text === '___') {
      blocks.push({ id: `b-${idx++}`, type: 'hr', en: '---' });
    } else if (/^#{1,6}\s+/.test(b.text) && !b.text.includes('\n')) {
      blocks.push({ id: `b-${idx++}`, type: 'heading', en: b.text });
    } else {
      blocks.push({ id: `b-${idx++}`, type: 'prose', en: b.text });
    }
  }
  return blocks;
}

function normalizeNonCodeChunk(chunk, stats) {
  const paragraphs = chunk.split(/\n\n+/);
  const out = paragraphs.map((p) => {
    const rawLines = p.split('\n');
    const nonEmpty = rawLines.filter((l) => l.length > 0);
    if (
      nonEmpty.length >= 1 &&
      nonEmpty.every(
        (l) =>
          TOP_LEVEL_LIST_RE.test(l) &&
          !/^\s/.test(l) &&
          !l.startsWith('|') &&
          !l.startsWith('#')
      )
    ) {
      const cleaned = nonEmpty.map((line) => {
        if (STUCK_DIGIT_RE.test(line)) {
          stats.cleanedDigits++;
          return line.replace(/^-\s+\d+([A-Z])/, '- $1');
        }
        return line;
      });
      if (cleaned.length > 1) {
        stats.splitLists++;
        stats.splitItems += cleaned.length;
      }
      return cleaned.join('\n\n');
    }
    return p;
  });
  return out.join('\n\n');
}

function normalizePartnerMarkdown(md, stats) {
  if (!md) return md;
  const text = md.replace(/\r\n/g, '\n');
  const lines = text.split('\n');
  const parts = [];
  let inCode = false;
  let buf = [];

  for (const ln of lines) {
    if (ln.trim().startsWith('```')) {
      if (!inCode) {
        if (buf.length) {
          parts.push({ isCode: false, text: buf.join('\n') });
          buf = [];
        }
        inCode = true;
        buf.push(ln);
      } else {
        buf.push(ln);
        parts.push({ isCode: true, text: buf.join('\n') });
        buf = [];
        inCode = false;
      }
    } else {
      buf.push(ln);
    }
  }
  if (buf.length) {
    parts.push({ isCode: inCode, text: buf.join('\n') });
  }

  return parts
    .map((p) => (p.isCode ? p.text : normalizeNonCodeChunk(p.text, stats)))
    .join('\n');
}

function main() {
  const catalogPath = path.join(COURSES_ROOT, 'catalog.json');
  const catalog = JSON.parse(fs.readFileSync(catalogPath, 'utf8'));

  const partnerFolders = [];
  for (const entry of catalog.entries || []) {
    if (entry.type === 'course') {
      const c = entry.course || {};
      const isPartner =
        c.access_tier === 'partner' ||
        c.source_platform === 'anthropic-partners.skilljar.com' ||
        String(entry.folder || '').startsWith('P');
      if (isPartner) partnerFolders.push(entry.folder);
    }
  }

  const stats = {
    coursesUpdated: 0,
    lessonsUpdated: 0,
    enFilesUpdated: 0,
    trFilesUpdated: 0,
    splitLists: 0,
    splitItems: 0,
    cleanedDigits: 0,
  };

  for (const folder of partnerFolders) {
    const courseDir = path.join(COURSES_ROOT, folder);
    const cJsonPath = path.join(courseDir, 'course.json');
    const rawCourse = JSON.parse(fs.readFileSync(cJsonPath, 'utf8'));
    const trPath = path.join(courseDir, 'translations.vi.json');
    const hasTr = fs.existsSync(trPath);
    const tr = hasTr ? JSON.parse(fs.readFileSync(trPath, 'utf8')) : null;

    let courseChanged = false;
    let trChanged = false;

    for (const sec of rawCourse.sections || []) {
      for (const les of sec.lessons || []) {
        const oldMd = les.markdown_en || '';
        const newMd = normalizePartnerMarkdown(oldMd, stats);
        if (newMd === oldMd) continue;

        courseChanged = true;
        stats.lessonsUpdated++;

        const sPad = String(sec.index).padStart(2, '0');
        const lPad = String(les.index).padStart(2, '0');
        const lessonSlug = `${sPad}-${lPad}-${les.slug || 'lesson'}`;

        if (tr && tr.lessons?.[lessonSlug]?.blocks) {
          const oldYoutube = extractYoutubeId(les.video_url, oldMd);
          const newYoutube = extractYoutubeId(les.video_url, newMd);
          const oldBlocks = splitMarkdownBlocks(cleanMarkdownForReader(oldMd, Boolean(oldYoutube)));
          const newBlocks = splitMarkdownBlocks(cleanMarkdownForReader(newMd, Boolean(newYoutube)));

          const oldTrBlocks = tr.lessons[lessonSlug].blocks;
          const remapped = {};
          let ni = 0;

          for (let oi = 0; oi < oldBlocks.length; oi++) {
            const ob = oldBlocks[oi];
            const oldLines = ob.en.split('\n').filter((l) => l.length > 0);
            const isMultiList =
              ob.type === 'prose' &&
              oldLines.length > 1 &&
              oldLines.every(
                (l) =>
                  TOP_LEVEL_LIST_RE.test(l) &&
                  !/^\s/.test(l) &&
                  !l.startsWith('|') &&
                  !l.startsWith('#')
              );

            if (isMultiList) {
              const oldVi = oldTrBlocks[ob.id];
              if (oldVi !== undefined) {
                const viLines = String(oldVi)
                  .split('\n')
                  .map((l) => l.trim())
                  .filter(Boolean);
                if (viLines.length !== oldLines.length) {
                  throw new Error(
                    `Line count mismatch in ${folder} ${lessonSlug} ${ob.id}: EN ${oldLines.length} vs VI ${viLines.length}`
                  );
                }
                for (let k = 0; k < oldLines.length; k++) {
                  let viLine = viLines[k];
                  if (STUCK_DIGIT_RE.test(oldLines[k])) {
                    viLine = viLine.replace(/^-\s+\d+\.\s+/, '- ');
                  }
                  remapped[newBlocks[ni + k].id] = viLine;
                }
              }
              ni += oldLines.length;
            } else {
              if (oldTrBlocks[ob.id] !== undefined) {
                remapped[newBlocks[ni].id] = oldTrBlocks[ob.id];
              }
              ni += 1;
            }
          }

          if (ni !== newBlocks.length) {
            throw new Error(
              `Block lockstep mismatch in ${folder} ${lessonSlug}: mapped ${ni} !== newBlocks ${newBlocks.length}`
            );
          }
          tr.lessons[lessonSlug].blocks = remapped;
          trChanged = true;
        }

        les.markdown_en = newMd;

        if (les.en_file) {
          const enPath = path.join(courseDir, les.en_file);
          if (fs.existsSync(enPath)) {
            const enRaw = fs.readFileSync(enPath, 'utf8').replace(/\r\n/g, '\n');
            const sepIdx = enRaw.indexOf('\n---\n');
            if (sepIdx !== -1) {
              const header = enRaw.slice(0, sepIdx + 5);
              const body = enRaw.slice(sepIdx + 5);
              const dummyStats = { cleanedDigits: 0, splitLists: 0, splitItems: 0 };
              const newBody = normalizePartnerMarkdown(body, dummyStats);
              const updatedEn = header + newBody;
              if (updatedEn !== enRaw) {
                fs.writeFileSync(enPath, updatedEn, 'utf8');
                stats.enFilesUpdated++;
              }
            }
          }
        }
      }
    }

    if (courseChanged) {
      fs.writeFileSync(cJsonPath, JSON.stringify(rawCourse, null, 2) + '\n', 'utf8');
      stats.coursesUpdated++;
    }
    if (trChanged) {
      fs.writeFileSync(trPath, JSON.stringify(tr, null, 2) + '\n', 'utf8');
      stats.trFilesUpdated++;
    }
  }

  console.log('[normalize-partner-lists] Done:', JSON.stringify(stats));
}

main();
