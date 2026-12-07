import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const WEB_DIR = path.resolve(__dirname, '..');
const COURSES_ROOT = path.resolve(WEB_DIR, '..', 'courses');
const ACADEMY_ORIGIN = 'https://academy.claude.com';

const ACADEMY_SLUG_TO_FOLDER = {
  'claude-101': '01-claude-101',
  'claude-code-101': '02-claude-code-101',
  'claude-platform-101': '03-claude-platform-101',
  'introduction-to-claude-cowork': '04-introduction-to-claude-cowork',
  'claude-code-in-action': '05-claude-code-in-action',
  'ai-fluency-framework-foundations': '06-ai-fluency-framework-foundations',
  'building-with-the-claude-api': '07-claude-with-the-anthropic-api',
  'introduction-to-model-context-protocol': '08-introduction-to-model-context-protocol',
  'ai-fluency-for-educators': '09-ai-fluency-for-educators',
  'ai-fluency-for-students': '10-ai-fluency-for-students',
  'model-context-protocol-advanced-topics': '11-model-context-protocol-advanced-topics',
  'claude-with-amazon-bedrock': '12-claude-in-amazon-bedrock',
  'claude-with-google-cloud-s-vertex-ai': '13-claude-with-google-vertex',
  'teaching-ai-fluency': '14-teaching-ai-fluency',
  'ai-fluency-for-nonprofits': '15-ai-fluency-for-nonprofits',
  'introduction-to-agent-skills': '16-introduction-to-agent-skills',
  'introduction-to-subagents': '17-introduction-to-subagents',
  'ai-capabilities-and-limitations': '18-ai-capabilities-and-limitations',
  'ai-fluency-for-small-businesses': '19-ai-fluency-for-small-businesses',
  'ai-fluency-for-builders': '20-ai-fluency-for-builders',
  'ai-fluency-for-k-12-educators': '21-path-ai-fluency-for-pk-12-educators/01-ai-fluency-for-pk12-educators',
  'ai-fluency-for-pk-12-train-the-trainer': '21-path-ai-fluency-for-pk-12-educators/02-ai-fluency-for-pk-12-train-the-trainer',
  'ai-fluency-for-creative-work': '22-ai-fluency-for-creative-work',
  'deploying-claude-enterprise-with-confidence': '23-deploying-claude-enterprise-with-confidence',
  'introduction-to-claude-tag': '24-introduction-to-claude-tag',
  'ai-native-sdlc-playbook': '25-ai-native-sdlc-playbook',
  'building-effective-human-agent-teams': '26-building-effective-human-agent-teams',
  'tool-use-with-the-messages-api': '27-tool-use-with-the-messages-api',
  'introduction-to-evals': '28-introduction-to-evals',
};

const LESSON_IMAGE_SYNC_SLUGS = new Set([
  'building-with-the-claude-api',
  'introduction-to-model-context-protocol',
  'model-context-protocol-advanced-topics',
  'claude-with-amazon-bedrock',
  'claude-with-google-cloud-s-vertex-ai',
  'ai-fluency-for-k-12-educators',
  'tool-use-with-the-messages-api',
]);

function decodeHtml(s) {
  if (!s) return '';
  return s
    .replace(/&#x27;/g, "'")
    .replace(/&apos;/g, "'")
    .replace(/&quot;/g, '"')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&#x2F;/g, '/')
    .replace(/&nbsp;/g, ' ')
    .replace(/&#(\d+);/g, (_, n) => String.fromCharCode(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCharCode(parseInt(h, 16)));
}

function stripTags(html) {
  return decodeHtml(html.replace(/<[^>]+>/g, ''))
    .replace(/[\uE000-\uF8FF]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

function normalizeTitle(s) {
  return decodeHtml(s || '')
    .toLowerCase()
    .replace(/&/g, 'and')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

function sanitizeAlt(alt) {
  return decodeHtml(alt || '')
    .replace(/[\r\n]+/g, ' ')
    .replace(/\[/g, '(')
    .replace(/\]/g, ')')
    .replace(/\s+/g, ' ')
    .trim();
}

function absAcademyUrl(src) {
  if (!src) return '';
  if (src.startsWith('http://') || src.startsWith('https://')) return src;
  return `${ACADEMY_ORIGIN}${src.startsWith('/') ? '' : '/'}${src}`;
}

async function fetchText(url) {
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`HTTP ${res.status} for ${url}`);
  }
  return await res.text();
}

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
    } else if (!trimmed) {
      if (buf.length) {
        rawBlocks.push({ kind: 'prose', text: buf.join('\n').trim() });
        buf = [];
      }
    } else {
      buf.push(ln);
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

function parseThumbnail(html) {
  const mainMatch = html.match(/<main[^>]*>([\s\S]*?)<\/main>/);
  const scope = mainMatch ? mainMatch[1] : html;
  const lightMatch = scope.match(/<img[^>]+src="(\/assets\/v1\/thumbnail\.light-[^"]+)"/);
  const darkMatch = scope.match(/<img[^>]+src="(\/assets\/v1\/thumbnail\.dark-[^"]+)"/);
  if (!lightMatch && !darkMatch) return null;
  return {
    light: lightMatch ? absAcademyUrl(lightMatch[1]) : absAcademyUrl(darkMatch[1]),
    dark: darkMatch ? absAcademyUrl(darkMatch[1]) : absAcademyUrl(lightMatch[1]),
  };
}

function parseInsideCourse(html, courseSections) {
  const insideMatch = html.match(/<section[^>]*><h2[^>]*>Inside the course<\/h2>([\s\S]*?)<\/section>/);
  if (!insideMatch) return [];
  const insideHtml = insideMatch[1];
  const parts = insideHtml.split(/(?=<div class="flex flex-col gap-3">)/).filter((p) => p.includes('<h3'));

  const result = [];
  for (const p of parts) {
    const titleMatch = p.match(/<h3[^>]*>([\s\S]*?)<\/h3>/);
    if (!titleMatch) continue;
    const title = stripTags(titleMatch[1]);
    const countMatch = p.match(/<span[^>]*>(\d+\s+lessons?)<\/span>/i);
    const lessonCountLabel = countMatch ? stripTags(countMatch[1]) : '';
    const descMatch = p.match(/<p[^>]*>([\s\S]*?)<\/p>/);
    const description = descMatch ? stripTags(descMatch[1]) : '';

    const images = [];
    const seenUrls = new Set();
    const buttonRe = /<button[^>]*aria-label="([^"]*)"[^>]*>([\s\S]*?)<\/button>/g;
    let bm;
    while ((bm = buttonRe.exec(p)) !== null) {
      const ariaAlt = sanitizeAlt(bm[1]);
      const imgTag = bm[2].match(/<img[^>]+>/);
      if (!imgTag) continue;
      const srcM = imgTag[0].match(/src="([^"]+)"/);
      if (!srcM) continue;
      const url = absAcademyUrl(srcM[1]);
      if (seenUrls.has(url)) continue;
      seenUrls.add(url);
      const wM = imgTag[0].match(/width="(\d+)"/);
      const hM = imgTag[0].match(/height="(\d+)"/);
      const altM = imgTag[0].match(/alt="([^"]*)"/);
      images.push({
        url,
        alt: ariaAlt || (altM ? sanitizeAlt(altM[1]) : ''),
        ...(wM ? { width: Number(wM[1]) } : {}),
        ...(hM ? { height: Number(hM[1]) } : {}),
      });
    }

    if (images.length === 0) {
      const imgRe = /<img[^>]+>/g;
      let im;
      while ((im = imgRe.exec(p)) !== null) {
        const srcM = im[0].match(/src="([^"]+)"/);
        if (!srcM) continue;
        const url = absAcademyUrl(srcM[1]);
        if (seenUrls.has(url)) continue;
        seenUrls.add(url);
        const wM = im[0].match(/width="(\d+)"/);
        const hM = im[0].match(/height="(\d+)"/);
        const altM = im[0].match(/alt="([^"]*)"/);
        images.push({
          url,
          alt: altM ? sanitizeAlt(altM[1]) : '',
          ...(wM ? { width: Number(wM[1]) } : {}),
          ...(hM ? { height: Number(hM[1]) } : {}),
        });
      }
    }

    const normTitle = normalizeTitle(title);
    const matchedSec = (courseSections || []).find((s) => normalizeTitle(s.title) === normTitle);
    const sectionIndex = matchedSec ? matchedSec.index : null;
    if (matchedSec && description && (!matchedSec.summary || !matchedSec.summary.trim())) {
      matchedSec.summary = description;
    }

    result.push({
      title,
      section_index: sectionIndex,
      lesson_count_label: lessonCountLabel,
      description,
      images,
    });
  }
  return result;
}

function parseArticleOverview(html) {
  const artMatch = html.match(/<article[^>]*class="[^"]*mdx-article[^"]*"[^>]*>([\s\S]*?)<\/article>/);
  if (!artMatch) return { about: [], prerequisites: [], audience: [] };
  const artHtml = artMatch[1];

  const about = [];
  const prerequisites = [];
  const audience = [];

  const chunks = artHtml.split(/(?=<h2[^>]*>)/);
  for (const chunk of chunks) {
    const h2M = chunk.match(/^<h2[^>]*>([\s\S]*?)<\/h2>([\s\S]*)$/);
    if (!h2M) {
      const pRe = /<p[^>]*>([\s\S]*?)<\/p>/g;
      let pm;
      while ((pm = pRe.exec(chunk)) !== null) {
        const t = stripTags(pm[1]);
        if (t) about.push(t);
      }
      continue;
    }

    const heading = stripTags(h2M[1]).toLowerCase();
    const body = h2M[2];
    const items = [];
    const itemRe = /<(?:p|li)[^>]*>([\s\S]*?)<\/(?:p|li)>/g;
    let m;
    while ((m = itemRe.exec(body)) !== null) {
      const t = stripTags(m[1]);
      if (t) items.push(t);
    }

    if (heading.includes('prerequisite')) {
      prerequisites.push(...items);
    } else if (heading.includes('who this') || heading.includes('audience')) {
      audience.push(...items);
    }
  }
  return { about, prerequisites, audience };
}

function tokenizeWords(s) {
  return normalizeTitle(s)
    .split(/\s+/)
    .filter((w) => w.length > 2);
}

function similarityScore(a, b) {
  const normA = normalizeTitle(a);
  const normB = normalizeTitle(b);
  if (!normA || !normB) return 0;
  if (normA === normB) return 1;
  if (normA.length >= 16 && normB.includes(normA)) return 0.9;
  if (normB.length >= 16 && normA.includes(normB)) return 0.9;

  const setA = new Set(tokenizeWords(a));
  const setB = new Set(tokenizeWords(b));
  if (setA.size === 0 || setB.size === 0) return 0;
  let inter = 0;
  for (const w of setA) {
    if (setB.has(w)) inter++;
  }
  return inter / Math.max(setA.size, setB.size);
}

function parseRemoteArticleTokens(html) {
  const artMatch = html.match(/<article[^>]*>([\s\S]*?)<\/article>/);
  if (!artMatch) return [];
  const artHtml = artMatch[1];

  const tokens = [];
  const tagRe = /<(h[1-6]|p|li)[^>]*>([\s\S]*?)<\/\1>|<img[^>]+src="(\/assets\/(?:media|content)\/[^"]+)"[^>]*>/gi;
  let m;
  while ((m = tagRe.exec(artHtml)) !== null) {
    if (m[3]) {
      const tag = m[0];
      const altM = tag.match(/alt="([^"]*)"/);
      tokens.push({
        kind: 'img',
        url: absAcademyUrl(m[3]),
        alt: altM ? sanitizeAlt(altM[1]) : '',
      });
      continue;
    }

    const tagName = m[1].toLowerCase();
    const inner = m[2];
    const imgMatch = inner.match(/<img[^>]+src="(\/assets\/(?:media|content)\/[^"]+)"[^>]*>/i);
    if (imgMatch) {
      const altM = imgMatch[0].match(/alt="([^"]*)"/);
      tokens.push({
        kind: 'img',
        url: absAcademyUrl(imgMatch[1]),
        alt: altM ? sanitizeAlt(altM[1]) : '',
      });
      const remText = stripTags(inner.replace(/<img[^>]*>/gi, ''));
      if (remText && remText.length > 3) {
        tokens.push({
          kind: tagName.startsWith('h') ? 'heading' : 'text',
          text: remText,
        });
      }
      continue;
    }

    const text = stripTags(inner);
    if (!text) continue;
    tokens.push({
      kind: tagName.startsWith('h') ? 'heading' : 'text',
      text,
    });
  }
  return tokens;
}

function findBestBlockIndex(queryText, blocks, minIndex, preferIndex) {
  let bestIdx = -1;
  let bestScore = 0;
  for (let i = Math.max(0, minIndex); i < blocks.length; i++) {
    const b = blocks[i];
    if (b.type === 'code' || b.type === 'hr') continue;
    const score = similarityScore(queryText, b.en);
    if (score >= 0.4) {
      // Slight tie-breaker toward preferIndex
      const distPenalty = Math.abs(i - preferIndex) * 0.002;
      const adjusted = score - distPenalty;
      if (adjusted > bestScore) {
        bestScore = adjusted;
        bestIdx = i;
      }
    }
  }
  return bestIdx;
}

function matchRemoteLesson(remoteSlug, remoteTitle, allLessons) {
  for (const les of allLessons) {
    if (les.academy_url && les.academy_url.endsWith('/' + remoteSlug)) return les;
  }
  for (const les of allLessons) {
    if (les.slug === remoteSlug) return les;
  }
  const normRemoteTitle = normalizeTitle(remoteTitle);
  if (normRemoteTitle) {
    for (const les of allLessons) {
      if (normalizeTitle(les.title) === normRemoteTitle) return les;
    }
  }
  for (const les of allLessons) {
    if (les.slug.startsWith(remoteSlug + '-') || remoteSlug.startsWith(les.slug + '-')) {
      return les;
    }
  }
  return null;
}

function fixRelativeMediaInAllCourses() {
  const dirs = [];
  const entries = fs.readdirSync(COURSES_ROOT, { withFileTypes: true });
  for (const ent of entries) {
    if (!ent.isDirectory()) continue;
    const full = path.join(COURSES_ROOT, ent.name);
    if (fs.existsSync(path.join(full, 'course.json'))) {
      dirs.push(full);
    } else {
      for (const sub of fs.readdirSync(full, { withFileTypes: true })) {
        if (sub.isDirectory() && fs.existsSync(path.join(full, sub.name, 'course.json'))) {
          dirs.push(path.join(full, sub.name));
        }
      }
    }
  }

  let fixedFiles = 0;
  for (const dir of dirs) {
    for (const fname of ['course.json', 'translations.vi.json']) {
      const fp = path.join(dir, fname);
      if (!fs.existsSync(fp)) continue;
      const raw = fs.readFileSync(fp, 'utf8');
      if (raw.includes('](/assets/media/')) {
        const updated = raw.replace(/\]\(\/assets\/media\//g, `](${ACADEMY_ORIGIN}/assets/media/`);
        fs.writeFileSync(fp, updated, 'utf8');
        fixedFiles++;
      }
    }
  }
  return fixedFiles;
}

async function syncLessonImagesForCourse(slug, course, courseHtml) {
  const lessonSlugRe = new RegExp(`/courses/${slug}/([a-z0-9-]+)`, 'g');
  const remoteSlugs = [...new Set([...courseHtml.matchAll(lessonSlugRe)].map((m) => m[1]))].filter(
    (s) => !s.startsWith('course-') && s !== 'badge'
  );

  const allLessons = (course.sections || []).flatMap((s) => s.lessons || []);
  let syncedLessons = 0;
  let syncedImages = 0;

  const BATCH_SIZE = 8;
  for (let i = 0; i < remoteSlugs.length; i += BATCH_SIZE) {
    const batch = remoteSlugs.slice(i, i + BATCH_SIZE);
    await Promise.all(
      batch.map(async (rSlug) => {
        const url = `${ACADEMY_ORIGIN}/courses/${slug}/${rSlug}`;
        const lHtml = await fetchText(url);
        const tokens = parseRemoteArticleTokens(lHtml);
        const imgTokens = tokens.filter((t) => t.kind === 'img');
        if (imgTokens.length === 0) return;

        const h1M = lHtml.match(/<h1[^>]*>([\s\S]*?)<\/h1>/);
        const rTitle = h1M ? stripTags(h1M[1]) : '';
        const localLes = matchRemoteLesson(rSlug, rTitle, allLessons);
        if (!localLes) return;

        const hasYt = Boolean(extractYoutubeId(localLes.video_url, localLes.markdown_en));
        const cleanedMd = cleanMarkdownForReader(localLes.markdown_en || '', hasYt);
        const localBlocks = splitMarkdownBlocks(cleanedMd);
        if (localBlocks.length === 0) return;

        const missingImgs = [];
        let minBlockIdx = 0;
        for (let ti = 0; ti < tokens.length; ti++) {
          const tok = tokens[ti];
          if (tok.kind !== 'img') continue;
          if ((localLes.markdown_en || '').includes(tok.url)) continue;

          const preferIdx = Math.min(
            localBlocks.length - 1,
            Math.floor((ti / Math.max(1, tokens.length)) * localBlocks.length)
          );

          let afterIdx = -1;
          // 1. Try preceding text/heading
          for (let pj = ti - 1; pj >= 0; pj--) {
            if (tokens[pj].kind === 'text' || tokens[pj].kind === 'heading') {
              const found = findBestBlockIndex(tokens[pj].text, localBlocks, minBlockIdx, preferIdx);
              if (found !== -1) {
                afterIdx = found;
              }
              break;
            }
          }
          // 2. Try following text/heading (place right before it)
          if (afterIdx === -1) {
            for (let nj = ti + 1; nj < tokens.length; nj++) {
              if (tokens[nj].kind === 'text' || tokens[nj].kind === 'heading') {
                const found = findBestBlockIndex(tokens[nj].text, localBlocks, minBlockIdx, preferIdx);
                if (found !== -1) {
                  afterIdx = Math.max(-1, found - 1);
                }
                break;
              }
            }
          }
          // 3. Fallback: nearest preceding heading
          if (afterIdx === -1) {
            for (let pj = ti - 1; pj >= 0; pj--) {
              if (tokens[pj].kind === 'heading') {
                const found = findBestBlockIndex(tokens[pj].text, localBlocks, minBlockIdx, preferIdx);
                if (found !== -1) {
                  afterIdx = found;
                  break;
                }
              }
            }
          }
          // 4. Final fallback: proportional block index
          if (afterIdx === -1) {
            afterIdx = Math.max(minBlockIdx, preferIdx);
          }

          afterIdx = Math.min(localBlocks.length - 1, Math.max(-1, afterIdx));
          minBlockIdx = Math.max(minBlockIdx, afterIdx);
          missingImgs.push({
            after_block_index: afterIdx,
            url: tok.url,
            alt: tok.alt,
          });
        }

        if (missingImgs.length > 0) {
          localLes.academy_images = missingImgs;
          syncedLessons++;
          syncedImages += missingImgs.length;
        }
      })
    );
  }
  return { syncedLessons, syncedImages };
}

async function main() {
  const fixedRelFiles = fixRelativeMediaInAllCourses();
  console.log(`[sync-academy] Fixed relative /assets/media/ links in ${fixedRelFiles} JSON file(s).`);

  let thumbCount = 0;
  let insideCoursesCount = 0;
  let totalPreviewImages = 0;
  let totalSyncedLessonImgs = 0;
  let totalSyncedLessons = 0;

  for (const [slug, folder] of Object.entries(ACADEMY_SLUG_TO_FOLDER)) {
    const coursePath = path.join(COURSES_ROOT, folder, 'course.json');
    if (!fs.existsSync(coursePath)) {
      console.warn(`[sync-academy] Missing course.json: ${coursePath}`);
      continue;
    }

    const course = JSON.parse(fs.readFileSync(coursePath, 'utf8'));
    const courseUrl = `${ACADEMY_ORIGIN}/courses/${slug}`;
    const html = await fetchText(courseUrl);

    course.academy_url = courseUrl;

    const thumb = parseThumbnail(html);
    if (thumb) {
      course.thumbnail = thumb;
      thumbCount++;
    }

    const inside = parseInsideCourse(html, course.sections);
    if (inside.length > 0) {
      course.inside_course = inside;
      insideCoursesCount++;
      totalPreviewImages += inside.reduce((acc, m) => acc + m.images.length, 0);
    }

    const ov = parseArticleOverview(html);
    if ((!Array.isArray(course.about) || course.about.length === 0) && ov.about.length > 0) {
      course.about = ov.about;
    }
    if (
      (!Array.isArray(course.prerequisites) || course.prerequisites.length === 0) &&
      ov.prerequisites.length > 0
    ) {
      course.prerequisites = ov.prerequisites;
    }
    if ((!Array.isArray(course.audience) || course.audience.length === 0) && ov.audience.length > 0) {
      course.audience = ov.audience;
    }

    if (LESSON_IMAGE_SYNC_SLUGS.has(slug)) {
      const { syncedLessons, syncedImages } = await syncLessonImagesForCourse(slug, course, html);
      totalSyncedLessons += syncedLessons;
      totalSyncedLessonImgs += syncedImages;
      console.log(
        `[sync-academy] ${folder}: synced ${syncedImages} inline lesson images across ${syncedLessons} lessons.`
      );
    }

    fs.writeFileSync(coursePath, JSON.stringify(course, null, 2) + '\n', 'utf8');
  }

  console.log(
    `[sync-academy] Done: ${thumbCount}/29 thumbnails, ${insideCoursesCount} inside_course sections (${totalPreviewImages} preview images), ${totalSyncedLessonImgs} inline lesson images (${totalSyncedLessons} lessons).`
  );
}

main().catch((err) => {
  console.error('[sync-academy] Error:', err);
  process.exit(1);
});
