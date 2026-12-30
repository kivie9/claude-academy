#!/usr/bin/env node
import fs from 'node:fs/promises';
import path from 'node:path';
import { execSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import {
  cleanMarkdownForReader,
  extractYoutubeId,
  splitMarkdownBlocks,
} from './lib/markdown-utils.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '../..');
const COURSE_DIR = path.join(ROOT, 'courses/27-tool-use-with-the-messages-api');
const COURSE_JSON_PATH = path.join(COURSE_DIR, 'course.json');
const TR_JSON_PATH = path.join(COURSE_DIR, 'translations.vi.json');
const BASE_URL = 'https://academy.claude.com';

function decodeHtml(str) {
  return String(str || '')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#x27;/g, "'")
    .replace(/&#39;/g, "'")
    .replace(/&nbsp;/g, ' ')
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
    .replace(/&#x([0-9a-f]+);/gi, (_, h) => String.fromCodePoint(parseInt(h, 16)));
}

function absUrl(href) {
  if (!href) return '';
  const h = decodeHtml(href).trim();
  if (/^https?:\/\//i.test(h)) return h;
  if (h.startsWith('/')) return `${BASE_URL}${h}`;
  return `${BASE_URL}/${h}`;
}

function inlineHtmlToMd(html) {
  if (!html) return '';
  let s = html;
  // Remove screen-reader-only / aria-hidden anchor icons
  s = s.replace(/<a\b[^>]*aria-hidden="true"[^>]*>[\s\S]*?<\/a>/gi, '');
  s = s.replace(/<span\b[^>]*class="[^"]*sr-only[^"]*"[^>]*>[\s\S]*?<\/span>/gi, '');
  // Inline code
  s = s.replace(/<code\b[^>]*>([\s\S]*?)<\/code>/gi, (_, inner) => {
    const code = decodeHtml(inner.replace(/<[^>]+>/g, ''));
    return code.includes('`') ? `\`\` ${code} \`\`` : `\`${code}\``;
  });
  // Links
  s = s.replace(/<a\b[^>]*href="([^"]*)"[^>]*>([\s\S]*?)<\/a>/gi, (_, href, text) => {
    const label = inlineHtmlToMd(text).replace(/\s+/g, ' ').trim();
    const url = absUrl(href);
    return label ? `[${label}](${url})` : url;
  });
  // Strong / Bold
  s = s.replace(/<(?:strong|b)\b[^>]*>([\s\S]*?)<\/(?:strong|b)>/gi, (_, inner) => {
    const t = inlineHtmlToMd(inner).trim();
    return t ? `**${t}**` : '';
  });
  // Em / Italic
  s = s.replace(/<(?:em|i)\b[^>]*>([\s\S]*?)<\/(?:em|i)>/gi, (_, inner) => {
    const t = inlineHtmlToMd(inner).trim();
    return t ? `*${t}*` : '';
  });
  // Line breaks
  s = s.replace(/<br\s*\/?>/gi, '  \n');
  // Remaining tags
  s = s.replace(/<[^>]+>/g, '');
  s = decodeHtml(s);
  return s.replace(/[ \t]+/g, ' ').replace(/ +\n/g, '\n').trim();
}

function findMatchingClose(html, startIdx, tagName) {
  const openRe = new RegExp(`<${tagName}\\b[^>]*>`, 'gi');
  const closeRe = new RegExp(`</${tagName}>`, 'gi');
  const tagStart = html.indexOf('>', startIdx);
  if (tagStart === -1) return -1;
  let depth = 1;
  let pos = tagStart + 1;
  while (depth > 0 && pos < html.length) {
    openRe.lastIndex = pos;
    closeRe.lastIndex = pos;
    const nextOpen = openRe.exec(html);
    const nextClose = closeRe.exec(html);
    if (!nextClose) return html.length;
    if (nextOpen && nextOpen.index < nextClose.index) {
      depth++;
      pos = nextOpen.index + nextOpen[0].length;
    } else {
      depth--;
      if (depth === 0) return nextClose.index + nextClose[0].length;
      pos = nextClose.index + nextClose[0].length;
    }
  }
  return html.length;
}

function convertTable(tableHtml) {
  const rows = [...tableHtml.matchAll(/<tr\b[^>]*>([\s\S]*?)<\/tr>/gi)];
  if (rows.length === 0) return '';
  const parsedRows = rows.map((r) => {
    const cells = [...r[1].matchAll(/<(?:th|td)\b[^>]*>([\s\S]*?)<\/(?:th|td)>/gi)];
    return cells.map((c) => inlineHtmlToMd(c[1]).replace(/\|/g, '\\|').replace(/\n+/g, ' ').trim());
  });
  const colCount = Math.max(...parsedRows.map((r) => r.length));
  if (colCount === 0) return '';
  const norm = parsedRows.map((r) => {
    while (r.length < colCount) r.push('');
    return r;
  });
  const header = `| ${norm[0].join(' | ')} |`;
  const sep = `| ${norm[0].map(() => '---').join(' | ')} |`;
  const body = norm.slice(1).map((r) => `| ${r.join(' | ')} |`);
  return [header, sep, ...body].join('\n');
}

function convertList(listHtml, ordered) {
  const items = [];
  let pos = 0;
  while (pos < listHtml.length) {
    const liMatch = listHtml.slice(pos).match(/<li\b[^>]*>/i);
    if (!liMatch) break;
    const liStart = pos + liMatch.index;
    const liEnd = findMatchingClose(listHtml, liStart, 'li');
    const inner = listHtml.slice(liStart + liMatch[0].length, liEnd - 5);
    // Handle <p> inside <li>
    const pMatches = [...inner.matchAll(/<p\b[^>]*>([\s\S]*?)<\/p>/gi)];
    let itemText = '';
    if (pMatches.length > 0) {
      itemText = pMatches.map((m) => inlineHtmlToMd(m[1])).filter(Boolean).join('\n  ');
    } else {
      itemText = inlineHtmlToMd(inner);
    }
    if (itemText) {
      const prefix = ordered ? `${items.length + 1}. ` : '- ';
      items.push(`${prefix}${itemText}`);
    }
    pos = liEnd;
  }
  return items.join('\n');
}

function convertAside(asideHtml) {
  // Extract title <p class="text-sm font-semibold">...</p> if present
  let inner = asideHtml.replace(/^<aside\b[^>]*>/i, '').replace(/<\/aside>$/i, '');
  const parts = [];
  const titleMatch = inner.match(/<p\b[^>]*font-semibold[^>]*>([\s\S]*?)<\/p>/i);
  if (titleMatch) {
    const t = inlineHtmlToMd(titleMatch[1]);
    if (t) parts.push(`**${t}**`);
    inner = inner.replace(titleMatch[0], '');
  }
  const bodyPs = [...inner.matchAll(/<p\b[^>]*>([\s\S]*?)<\/p>/gi)];
  for (const p of bodyPs) {
    const t = inlineHtmlToMd(p[1]);
    if (t) parts.push(t);
  }
  if (parts.length === 0) {
    const fallback = inlineHtmlToMd(inner);
    if (fallback) parts.push(fallback);
  }
  return parts.map((p) => `> ${p}`).join('\n>\n');
}

function articleHtmlToMarkdown(articleHtml) {
  // Remove HTML comments
  let html = articleHtml.replace(/<!--[\s\S]*?-->/g, '');
  const blocks = [];
  let pos = 0;

  // Skip leading data-living-video wrapper
  const vidIdx = html.search(/<div\b[^>]*data-living-video/i);
  if (vidIdx !== -1 && vidIdx < 500) {
    pos = findMatchingClose(html, vidIdx, 'div');
  }

  while (pos < html.length) {
    const rest = html.slice(pos);
    // Find next meaningful block token
    const tokenMatch = rest.match(
      /<(h[1-4]|p|pre|ul|ol|table|aside|blockquote|figure)\b|<div\b[^>]*data-living-embed\b|<img\b|<span\b[^>]*class="[^"]*font-mono[^"]*text-footnote[^"]*"[^>]*>/i
    );
    if (!tokenMatch) break;

    const absIdx = pos + tokenMatch.index;
    const tag = (tokenMatch[1] || '').toLowerCase();

    if (tokenMatch[0].toLowerCase().startsWith('<div') && /data-living-embed/i.test(tokenMatch[0])) {
      const end = findMatchingClose(html, absIdx, 'div');
      const titleMatch = tokenMatch[0].match(/data-living-embed="([^"]*)"/i);
      const title = decodeHtml(titleMatch?.[1] || 'Interactive exercise').trim();
      blocks.push(`[Embedded: ${title}]`);
      pos = end;
      continue;
    }

    if (tokenMatch[0].toLowerCase().startsWith('<span')) {
      // Language label right before a <pre>
      const spanClose = html.indexOf('</span>', absIdx);
      const langRaw = spanClose !== -1 ? html.slice(absIdx + tokenMatch[0].length, spanClose).replace(/<[^>]+>/g, '').trim() : '';
      const afterSpan = html.slice(spanClose + 7);
      const nextPre = afterSpan.match(/^[\s\S]{0,600}?(<pre\b[^>]*>[\s\S]*?<\/pre>)/i);
      if (nextPre) {
        const preEnd = spanClose + 7 + nextPre.index + nextPre[0].length;
        const codeMatch = nextPre[1].match(/<code\b[^>]*>([\s\S]*?)<\/code>/i);
        const rawCode = codeMatch ? codeMatch[1] : nextPre[1].replace(/<\/?pre[^>]*>/gi, '');
        const cleanCode = decodeHtml(rawCode.replace(/<[^>]+>/g, '')).replace(/\n+$/, '');
        const lang = /^[a-z0-9_+-]+$/i.test(langRaw) ? langRaw.toLowerCase() : '';
        blocks.push(`\`\`\`${lang}\n${cleanCode}\n\`\`\``);
        pos = preEnd;
        continue;
      }
      pos = spanClose !== -1 ? spanClose + 7 : absIdx + tokenMatch[0].length;
      continue;
    }

    if (tokenMatch[0].toLowerCase().startsWith('<img')) {
      const imgEnd = html.indexOf('>', absIdx) + 1;
      const imgTag = html.slice(absIdx, imgEnd);
      const src = imgTag.match(/\bsrc="([^"]*)"/i)?.[1];
      const alt = decodeHtml(imgTag.match(/\balt="([^"]*)"/i)?.[1] || '');
      if (src) {
        blocks.push(`![${alt}](${absUrl(src)})`);
      }
      pos = imgEnd;
      continue;
    }

    if (tag === 'h1' || tag === 'h2' || tag === 'h3' || tag === 'h4') {
      const end = findMatchingClose(html, absIdx, tag);
      const inner = html.slice(absIdx, end).replace(/^<h[1-4]\b[^>]*>/i, '').replace(/<\/h[1-4]>$/i, '');
      const text = inlineHtmlToMd(inner);
      if (text) {
        const hashes = '#'.repeat(Number(tag[1]));
        blocks.push(`${hashes} ${text}`);
      }
      pos = end;
      continue;
    }

    if (tag === 'p') {
      const end = findMatchingClose(html, absIdx, 'p');
      const inner = html.slice(absIdx, end).replace(/^<p\b[^>]*>/i, '').replace(/<\/p>$/i, '');
      const text = inlineHtmlToMd(inner);
      if (text) blocks.push(text);
      pos = end;
      continue;
    }

    if (tag === 'pre') {
      const end = findMatchingClose(html, absIdx, 'pre');
      const preHtml = html.slice(absIdx, end);
      const codeMatch = preHtml.match(/<code\b[^>]*>([\s\S]*?)<\/code>/i);
      const rawCode = codeMatch ? codeMatch[1] : preHtml.replace(/^<pre\b[^>]*>/i, '').replace(/<\/pre>$/i, '');
      const cleanCode = decodeHtml(rawCode.replace(/<[^>]+>/g, '')).replace(/\n+$/, '');
      blocks.push(`\`\`\`\n${cleanCode}\n\`\`\``);
      pos = end;
      continue;
    }

    if (tag === 'ul' || tag === 'ol') {
      const end = findMatchingClose(html, absIdx, tag);
      const listHtml = html.slice(absIdx, end);
      const md = convertList(listHtml, tag === 'ol');
      if (md) blocks.push(md);
      pos = end;
      continue;
    }

    if (tag === 'table') {
      const end = findMatchingClose(html, absIdx, 'table');
      const md = convertTable(html.slice(absIdx, end));
      if (md) blocks.push(md);
      pos = end;
      continue;
    }

    if (tag === 'aside') {
      const end = findMatchingClose(html, absIdx, 'aside');
      const md = convertAside(html.slice(absIdx, end));
      if (md) blocks.push(md);
      pos = end;
      continue;
    }

    if (tag === 'blockquote') {
      const end = findMatchingClose(html, absIdx, 'blockquote');
      const inner = html.slice(absIdx, end).replace(/^<blockquote\b[^>]*>/i, '').replace(/<\/blockquote>$/i, '');
      const t = inlineHtmlToMd(inner);
      if (t) blocks.push(`> ${t}`);
      pos = end;
      continue;
    }

    if (tag === 'figure') {
      const end = findMatchingClose(html, absIdx, 'figure');
      const figHtml = html.slice(absIdx, end);
      const imgTag = figHtml.match(/<img\b[^>]*>/i)?.[0];
      if (imgTag) {
        const src = imgTag.match(/\bsrc="([^"]*)"/i)?.[1];
        const alt = decodeHtml(imgTag.match(/\balt="([^"]*)"/i)?.[1] || '');
        if (src) blocks.push(`![${alt}](${absUrl(src)})`);
      }
      pos = end;
      continue;
    }

    pos = absIdx + tokenMatch[0].length;
  }

  return blocks.join('\n\n');
}

async function main() {
  const course = JSON.parse(await fs.readFile(COURSE_JSON_PATH, 'utf8'));
  const oldCourse = JSON.parse(
    execSync('git show HEAD:courses/27-tool-use-with-the-messages-api/course.json', {
      cwd: ROOT,
      encoding: 'utf8',
    })
  );
  const tr = JSON.parse(await fs.readFile(TR_JSON_PATH, 'utf8'));
  const trLessons = tr.lessons || {};
  tr.lessons = trLessons;

  // Build old lesson lookup by lessonKey
  const oldLessonByKey = new Map();
  (oldCourse.sections || []).forEach((sec, si) => {
    (sec.lessons || []).forEach((les, li) => {
      const key = `${String(si + 1).padStart(2, '0')}-${String(li + 1).padStart(2, '0')}-${les.slug}`;
      oldLessonByKey.set(key, les);
    });
  });

  // Remove any unprefixed keys from earlier run
  for (const sec of course.sections || []) {
    for (const les of sec.lessons || []) {
      if (trLessons[les.slug]) {
        delete trLessons[les.slug];
      }
    }
  }

  const untranslatedReport = [];

  for (let si = 0; si < (course.sections || []).length; si++) {
    const sec = course.sections[si];
    for (let li = 0; li < (sec.lessons || []).length; li++) {
      const les = sec.lessons[li];
      const lessonKey = `${String(si + 1).padStart(2, '0')}-${String(li + 1).padStart(2, '0')}-${les.slug}`;
      if (les.slug === 'course-quiz' || !les.academy_url) continue;

      console.log(`Fetching ${lessonKey} from ${les.academy_url}...`);
      const res = await fetch(les.academy_url);
      if (!res.ok) {
        throw new Error(`HTTP ${res.status} for ${les.academy_url}`);
      }
      const html = await res.text();
      const artMatch = html.match(/<article[^>]*>([\s\S]*?)<\/article>/i);
      if (!artMatch) {
        throw new Error(`No <article> found for ${lessonKey}`);
      }

      const md = articleHtmlToMarkdown(artMatch[1]);
      const oldLes = oldLessonByKey.get(lessonKey) || les;
      const oldLen = (oldLes.markdown_en || '').length;
      les.markdown_en = md;

      // Build oldEn -> oldVi map from oldCourse + existing trLessons[lessonKey].blocks
      const oldTrLesson = trLessons[lessonKey] || {};
      const oldBlocksObj = oldTrLesson.blocks && !Array.isArray(oldTrLesson.blocks) ? oldTrLesson.blocks : {};
      const oldYtId = extractYoutubeId(oldLes.video_url || '', oldLes.markdown_en || '');
      const oldCleaned = cleanMarkdownForReader(oldLes.markdown_en || '', Boolean(oldYtId || oldLes.video_url));
      const oldParsedBlocks = splitMarkdownBlocks(oldCleaned);
      const exactMap = new Map();
      const norm = (s) => s.replace(/\s+/g, ' ').trim();
      for (const ob of oldParsedBlocks) {
        const vi = oldBlocksObj[ob.id];
        if (vi && typeof vi === 'string' && vi.trim()) {
          exactMap.set(norm(ob.en), vi);
        }
      }

      // Compute clean blocks matching build-data.mjs
      const ytId = extractYoutubeId(les.video_url || '', md);
      const cleanedEn = cleanMarkdownForReader(md, Boolean(ytId || les.video_url));
      const newBlocks = splitMarkdownBlocks(cleanedEn);

      const newBlocksObj = {};
      const missingForLesson = [];
      for (const blk of newBlocks) {
        if (blk.type === 'code') continue;
        const existingVi = exactMap.get(norm(blk.en));
        if (existingVi) {
          newBlocksObj[blk.id] = existingVi;
        } else {
          newBlocksObj[blk.id] = '';
          missingForLesson.push({ id: blk.id, type: blk.type, en: blk.en });
        }
      }

      trLessons[lessonKey] = {
        ...oldTrLesson,
        blocks: newBlocksObj,
      };

      const translatableCount = Object.keys(newBlocksObj).length;
      console.log(
        `  ${lessonKey}: oldLen=${oldLen} -> newLen=${md.length}, blocks=${newBlocks.length} (translatable=${translatableCount}), matched=${translatableCount - missingForLesson.length}, missing=${missingForLesson.length}`
      );
      if (missingForLesson.length > 0) {
        untranslatedReport.push({ lessonKey, missing: missingForLesson });
      }
    }
  }

  await fs.writeFile(COURSE_JSON_PATH, JSON.stringify(course, null, 2) + '\n', 'utf8');
  await fs.writeFile(TR_JSON_PATH, JSON.stringify(tr, null, 2) + '\n', 'utf8');

  console.log('\n=== UNTRANSLATED BLOCKS SUMMARY ===');
  let totalMissing = 0;
  for (const item of untranslatedReport) {
    totalMissing += item.missing.length;
    console.log(`\nLesson: ${item.lessonKey} (${item.missing.length} missing)`);
    for (const m of item.missing) {
      console.log(`  [${m.id}] (${m.type}) ${m.en.slice(0, 120).replace(/\n/g, ' ')}`);
    }
  }
  console.log(`\nTotal missing translations: ${totalMissing}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
