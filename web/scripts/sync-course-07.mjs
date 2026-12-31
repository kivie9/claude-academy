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
const COURSE_DIR = path.join(ROOT, 'courses/07-claude-with-the-anthropic-api');
const COURSE_JSON_PATH = path.join(COURSE_DIR, 'course.json');
const TR_JSON_PATH = path.join(COURSE_DIR, 'translations.vi.json');
const QUIZ_JSON_PATH = path.join(COURSE_DIR, 'quizzes.json');
const MISSING_OUT_PATH =
  'C:/Users/vanlo/.gemini/antigravity/brain/51648444-25c8-45b6-9b46-42ef161a8868/scratch/missing-07.json';

const BASE_URL = 'https://academy.claude.com';
const COURSE_SLUG_PATH = '/courses/building-with-the-claude-api';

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
  // Remove screen-reader-only / aria-hidden anchor icons and CDS icon spans
  s = s.replace(/<a\b[^>]*aria-hidden="true"[^>]*>[\s\S]*?<\/a>/gi, '');
  s = s.replace(/<span\b[^>]*class="[^"]*sr-only[^"]*"[^>]*>[\s\S]*?<\/span>/gi, '');
  s = s.replace(/<span\b[^>]*data-cds="Icon"[^>]*>[\s\S]*?<\/span>/gi, '');
  s = s.replace(/[\uE000-\uF8FF]/g, '');
  // Convert inline <img> BEFORE stripping remaining tags
  s = s.replace(/<img\b[^>]*>/gi, (imgTag) => {
    const src = imgTag.match(/\bsrc="([^"]*)"/i)?.[1];
    const alt = decodeHtml(imgTag.match(/\balt="([^"]*)"/i)?.[1] || '').replace(/\s+/g, ' ').trim();
    if (!src) return '';
    return `\n\n![${alt}](${absUrl(src)})\n\n`;
  });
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
  return s
    .replace(/[ \t]+/g, ' ')
    .replace(/ +\n/g, '\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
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
  let html = articleHtml.replace(/<!--[\s\S]*?-->/g, '');
  const blocks = [];
  let pos = 0;

  // Skip leading video skeleton (<div data-living-video...> or <div aria-busy="true" class="aspect-video...">)
  const leadCheck = html.slice(0, 600);
  const vidIdx = leadCheck.search(/<div\b[^>]*(?:data-living-video|class="[^"]*aspect-video[^"]*")/i);
  if (vidIdx !== -1) {
    pos = findMatchingClose(html, vidIdx, 'div');
  }

  while (pos < html.length) {
    const rest = html.slice(pos);
    const tokenMatch = rest.match(
      /<(h[1-4]|p|pre|ul|ol|table|aside|blockquote|figure)\b|<div\b[^>]*(?:data-living-embed|data-living-video|class="[^"]*aspect-video[^"]*")|<img\b|<span\b[^>]*class="[^"]*font-mono[^"]*text-footnote[^"]*"[^>]*>/i
    );
    if (!tokenMatch) break;

    const absIdx = pos + tokenMatch.index;
    const tag = (tokenMatch[1] || '').toLowerCase();

    if (tokenMatch[0].toLowerCase().startsWith('<div')) {
      const end = findMatchingClose(html, absIdx, 'div');
      if (/data-living-embed/i.test(tokenMatch[0])) {
        const titleMatch = tokenMatch[0].match(/data-living-embed="([^"]*)"/i);
        const title = decodeHtml(titleMatch?.[1] || 'Interactive exercise').trim();
        blocks.push(`[Embedded: ${title}]`);
      }
      // Otherwise skip video skeleton
      pos = end;
      continue;
    }

    if (tokenMatch[0].toLowerCase().startsWith('<span')) {
      const spanClose = html.indexOf('</span>', absIdx);
      const langRaw =
        spanClose !== -1
          ? html
              .slice(absIdx + tokenMatch[0].length, spanClose)
              .replace(/<[^>]+>/g, '')
              .trim()
          : '';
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
      const alt = decodeHtml(imgTag.match(/\balt="([^"]*)"/i)?.[1] || '').replace(/\s+/g, ' ').trim();
      if (src) {
        blocks.push(`![${alt}](${absUrl(src)})`);
      }
      pos = imgEnd;
      continue;
    }

    if (tag === 'h1' || tag === 'h2' || tag === 'h3' || tag === 'h4') {
      const end = findMatchingClose(html, absIdx, tag);
      const inner = html
        .slice(absIdx, end)
        .replace(/^<h[1-4]\b[^>]*>/i, '')
        .replace(/<\/h[1-4]>$/i, '');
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
      const inner = html
        .slice(absIdx, end)
        .replace(/^<p\b[^>]*>/i, '')
        .replace(/<\/p>$/i, '');
      const text = inlineHtmlToMd(inner);
      if (text && text !== 'Loading') {
        // If inlineHtmlToMd split out an image with \n\n, push each part cleanly
        for (const part of text.split(/\n{2,}/)) {
          const trimmed = part.trim();
          if (trimmed) blocks.push(trimmed);
        }
      }
      pos = end;
      continue;
    }

    if (tag === 'pre') {
      const end = findMatchingClose(html, absIdx, 'pre');
      const preHtml = html.slice(absIdx, end);
      const codeMatch = preHtml.match(/<code\b[^>]*>([\s\S]*?)<\/code>/i);
      const rawCode = codeMatch
        ? codeMatch[1]
        : preHtml.replace(/^<pre\b[^>]*>/i, '').replace(/<\/pre>$/i, '');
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
      const inner = html
        .slice(absIdx, end)
        .replace(/^<blockquote\b[^>]*>/i, '')
        .replace(/<\/blockquote>$/i, '');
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
        const alt = decodeHtml(imgTag.match(/\balt="([^"]*)"/i)?.[1] || '').replace(/\s+/g, ' ').trim();
        if (src) blocks.push(`![${alt}](${absUrl(src)})`);
      }
      pos = end;
      continue;
    }

    pos = absIdx + tokenMatch[0].length;
  }

  return blocks.join('\n\n');
}

function parseLiveSyllabus(courseHtml) {
  const insideIdx = courseHtml.indexOf('Inside the course');
  if (insideIdx === -1) throw new Error('Could not find "Inside the course" in live course HTML');
  const footerIdx = courseHtml.indexOf('Learn about AI', insideIdx);
  const slice = courseHtml.slice(insideIdx, footerIdx !== -1 ? footerIdx : undefined);

  const tokens = [
    ...slice.matchAll(
      /<h3[^>]*>([\s\S]*?)<\/h3>|<a\b[^>]*href="(\/courses\/building-with-the-claude-api\/[^"#?]+)"[^>]*>([\s\S]*?)<\/a>/gi
    ),
  ];

  const sections = [];
  const seenSlugs = new Set();
  let currentSec = null;

  for (const t of tokens) {
    if (t[1]) {
      const title = decodeHtml(t[1].replace(/<[^>]+>/g, '')).replace(/\s+/g, ' ').trim();
      if (!title) continue;
      currentSec = { title, lessons: [] };
      sections.push(currentSec);
    } else if (t[2]) {
      const slug = t[2].split('/').pop();
      if (!slug || slug === 'badge' || seenSlugs.has(slug)) continue;
      seenSlugs.add(slug);
      // Clean icon glyphs (Private Use Area) and trailing "Quiz" badge text
      let rawTitle = decodeHtml(
        t[3]
          .replace(/<span[^>]*data-cds="Icon"[^>]*>[\s\S]*?<\/span>/gi, ' ')
          .replace(/<[^>]+>/g, ' ')
      )
        .replace(/[\uE000-\uF8FF]/g, ' ')
        .replace(/\s+/g, ' ')
        .trim();
      rawTitle = rawTitle.replace(/\s+Quiz$/i, '').trim();
      if (!currentSec) {
        currentSec = { title: 'Course', lessons: [] };
        sections.push(currentSec);
      }
      currentSec.lessons.push({ slug, title: rawTitle });
    }
  }

  return sections.filter((s) => s.lessons.length > 0);
}

async function fetchLessonLive(slug) {
  const url = `${BASE_URL}${COURSE_SLUG_PATH}/${slug}`;
  const res = await fetch(url);
  if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
  const html = await res.text();
  const artMatch = html.match(/<article[^>]*>([\s\S]*?)<\/article>/i);
  if (!artMatch) throw new Error(`No <article> found for ${slug}`);

  const jsRel = html.match(
    /(\/assets\/v1\/content\/courses\/building-with-the-claude-api\/lessons\/[^"']+\.js)/
  )?.[1];
  let youtubeId = null;
  if (jsRel) {
    const rJs = await fetch(`${BASE_URL}${jsRel}`);
    if (rJs.ok) {
      const jsText = await rJs.text();
      youtubeId = jsText.match(/youtubeId:"([^"]+)"/)?.[1] || null;
    }
  }

  return {
    slug,
    url,
    youtubeId,
    markdown: articleHtmlToMarkdown(artMatch[1]),
  };
}

async function mapLimit(items, limit, fn) {
  const results = new Array(items.length);
  let nextIdx = 0;
  async function worker() {
    while (nextIdx < items.length) {
      const i = nextIdx++;
      results[i] = await fn(items[i], i);
    }
  }
  await Promise.all(Array.from({ length: Math.min(limit, items.length) }, () => worker()));
  return results;
}

async function main() {
  const oldCourse = JSON.parse(
    execSync('git show HEAD:courses/07-claude-with-the-anthropic-api/course.json', {
      cwd: ROOT,
      encoding: 'utf8',
    })
  );
  const oldTr = JSON.parse(
    execSync('git show HEAD:courses/07-claude-with-the-anthropic-api/translations.vi.json', {
      cwd: ROOT,
      encoding: 'utf8',
    })
  );
  const oldQuiz = JSON.parse(
    execSync('git show HEAD:courses/07-claude-with-the-anthropic-api/quizzes.json', {
      cwd: ROOT,
      encoding: 'utf8',
    })
  );

  // Build old lookups by unprefixed slug and old prefixed key
  const oldSecByTitle = new Map();
  const oldLesBySlug = new Map();
  (oldCourse.sections || []).forEach((sec, si) => {
    const secIdxStr = String(si + 1);
    oldSecByTitle.set(sec.title.toLowerCase(), {
      sec,
      trSec: (oldTr.sections || {})[secIdxStr] || null,
    });
    (sec.lessons || []).forEach((les, li) => {
      const oldKey = `${String(si + 1).padStart(2, '0')}-${String(li + 1).padStart(2, '0')}-${les.slug}`;
      oldLesBySlug.set(les.slug, {
        les,
        oldKey,
        trLes: (oldTr.lessons || {})[oldKey] || null,
        quizData: (oldQuiz.lessons || {})[oldKey] || null,
      });
    });
  });

  console.log(`Fetching live syllabus from ${BASE_URL}${COURSE_SLUG_PATH}...`);
  const courseRes = await fetch(`${BASE_URL}${COURSE_SLUG_PATH}`);
  if (!courseRes.ok) throw new Error(`HTTP ${courseRes.status} for course page`);
  const courseHtml = await courseRes.text();
  const liveSections = parseLiveSyllabus(courseHtml);

  const allLiveLessons = liveSections.flatMap((s) => s.lessons);
  console.log(`Parsed ${liveSections.length} sections, ${allLiveLessons.length} lessons from live syllabus.`);

  // Fetch all 75 live lessons with concurrency 6
  const fetchedList = await mapLimit(allLiveLessons, 6, (item) => fetchLessonLive(item.slug));
  const fetchedBySlug = new Map(fetchedList.map((f) => [f.slug, f]));

  const newSections = [];
  const newTrSections = {};
  const newTrLessons = {};
  const newQuizLessons = {};
  const missingBlocks = [];

  let globalIndex = 0;
  let videoCount = 0;
  let quizCount = 0;
  let matchedBlockCount = 0;
  let totalTranslatableBlocks = 0;

  const norm = (s) => s.replace(/\s+/g, ' ').trim();

  for (let si = 0; si < liveSections.length; si++) {
    const liveSec = liveSections[si];
    const secIdx = si + 1;
    const oldSecMatch = oldSecByTitle.get(liveSec.title.toLowerCase());
    const secTitleVi = oldSecMatch?.trSec?.titleVi || oldSecMatch?.sec?.title_vi || '';
    const secSummaryVi = oldSecMatch?.trSec?.summaryVi || '';

    newTrSections[String(secIdx)] = {
      titleVi: secTitleVi,
      summaryVi: secSummaryVi,
    };

    const newLessons = [];
    for (let li = 0; li < liveSec.lessons.length; li++) {
      const liveLes = liveSec.lessons[li];
      const lesIdx = li + 1;
      globalIndex++;
      const newKey = `${String(secIdx).padStart(2, '0')}-${String(lesIdx).padStart(2, '0')}-${liveLes.slug}`;

      const oldInfo = oldLesBySlug.get(liveLes.slug);
      const oldLes = oldInfo?.les || {};
      const fetched = fetchedBySlug.get(liveLes.slug);
      const isQuiz = Boolean(oldInfo?.quizData || oldLes.is_quiz || /^quiz-|^final-assessment$/.test(liveLes.slug));

      if (fetched.youtubeId) videoCount++;

      const newLes = {
        index: lesIdx,
        global_index: globalIndex,
        slug: liveLes.slug,
        title: liveLes.title || oldLes.title || liveLes.slug,
        title_vi: oldLes.title_vi || oldInfo?.trLes?.titleVi || '',
        url: oldLes.url || fetched.url,
        is_quiz: isQuiz,
        ...(oldLes.srt_file ? { srt_file: oldLes.srt_file } : {}),
        ...(oldLes.video_labels ? { video_labels: oldLes.video_labels } : {}),
        attachments: oldLes.attachments || [],
        ...(fetched.youtubeId ? { video_url: `https://www.youtube.com/watch?v=${fetched.youtubeId}` } : {}),
        markdown_en: fetched.markdown,
        markdown_vi: '',
        ...(oldLes.transcript_en ? { transcript_en: oldLes.transcript_en } : {}),
        ...(oldLes.transcript_vi ? { transcript_vi: oldLes.transcript_vi } : {}),
        academy_images: [],
        academy_url: fetched.url,
      };
      newLessons.push(newLes);

      if (oldInfo?.quizData) {
        newQuizLessons[newKey] = oldInfo.quizData;
        quizCount++;
      }

      // Build oldEn -> oldVi map
      const exactMap = new Map();
      const oldBlocksObj = oldInfo?.trLes?.blocks && !Array.isArray(oldInfo.trLes.blocks) ? oldInfo.trLes.blocks : {};
      if (oldLes.markdown_en) {
        const oldYt = extractYoutubeId(oldLes.video_url || '', oldLes.markdown_en);
        const oldCleaned = cleanMarkdownForReader(oldLes.markdown_en, Boolean(oldYt || oldLes.video_url));
        const oldParsed = splitMarkdownBlocks(oldCleaned);
        for (const ob of oldParsed) {
          const vi = oldBlocksObj[ob.id];
          if (vi && typeof vi === 'string' && vi.trim()) {
            exactMap.set(norm(ob.en), vi.trim());
          }
        }
      }

      const newTrLes = {
        titleVi: oldInfo?.trLes?.titleVi || oldLes.title_vi || '',
        academyUpdatesVi: oldInfo?.trLes?.academyUpdatesVi || [],
        blocks: {},
        ...(oldInfo?.trLes?.transcript ? { transcript: oldInfo.trLes.transcript } : {}),
      };

      if (!isQuiz) {
        const cleanedEn = cleanMarkdownForReader(fetched.markdown, Boolean(fetched.youtubeId));
        const newParsed = splitMarkdownBlocks(cleanedEn);
        for (const blk of newParsed) {
          if (blk.type === 'code') continue;
          totalTranslatableBlocks++;
          let existingVi = exactMap.get(norm(blk.en));
          if (!existingVi && blk.en.includes('\n')) {
            const lines = blk.en.split('\n');
            if (lines.every((ln) => /^(?:- |\d+\. )/.test(ln.trim()))) {
              const matchedLines = lines.map((ln) => exactMap.get(norm(ln)));
              if (matchedLines.every(Boolean)) {
                existingVi = matchedLines.join('\n');
              }
            }
          }
          if (existingVi) {
            newTrLes.blocks[blk.id] = existingVi;
            matchedBlockCount++;
          } else {
            newTrLes.blocks[blk.id] = '';
            missingBlocks.push({
              key: newKey,
              id: blk.id,
              type: blk.type,
              en: blk.en,
            });
          }
        }
      }

      newTrLessons[newKey] = newTrLes;
    }

    newSections.push({
      index: secIdx,
      title: liveSec.title,
      title_vi: secTitleVi,
      lessons: newLessons,
    });
  }

  const newCourse = {
    ...oldCourse,
    total_sections: newSections.length,
    total_lessons: globalIndex,
    sections: newSections,
  };

  const newTr = {
    ...oldTr,
    sections: newTrSections,
    lessons: newTrLessons,
  };

  const newQuiz = {
    ...oldQuiz,
    fetchedAt: new Date().toISOString(),
    lessons: newQuizLessons,
  };

  await fs.writeFile(COURSE_JSON_PATH, JSON.stringify(newCourse, null, 2) + '\n', 'utf8');
  await fs.writeFile(TR_JSON_PATH, JSON.stringify(newTr, null, 2) + '\n', 'utf8');
  await fs.writeFile(QUIZ_JSON_PATH, JSON.stringify(newQuiz, null, 2) + '\n', 'utf8');
  await fs.mkdir(path.dirname(MISSING_OUT_PATH), { recursive: true });
  await fs.writeFile(MISSING_OUT_PATH, JSON.stringify(missingBlocks, null, 2) + '\n', 'utf8');

  console.log('\n=== COURSE 07 SYNC SUMMARY ===');
  console.log(`Sections: ${newSections.length}`);
  console.log(`Lessons: ${globalIndex}`);
  console.log(`YouTube videos found: ${videoCount}`);
  console.log(`Quizzes remapped: ${quizCount}`);
  console.log(
    `Translatable blocks: ${totalTranslatableBlocks} | Matched VI: ${matchedBlockCount} | Missing VI: ${missingBlocks.length}`
  );
  console.log(`Missing blocks written to: ${MISSING_OUT_PATH}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
