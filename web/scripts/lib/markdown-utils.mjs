export function extractYoutubeId(videoUrl, markdownEn) {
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

export function cleanMarkdownForReader(md, hasYoutubePlayer) {
  if (!md) return '';
  let text = md.replace(/\r\n/g, '\n');
  if (hasYoutubePlayer) {
    // Remove redundant raw embed lines when we already render the embedded YouTube player cleanly above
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

export function splitMarkdownBlocks(mdText) {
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
      blocks.push({ id: `b-${idx++}`, type: 'code', en: b.text, vi: '' });
    } else if (b.text === '---' || b.text === '***' || b.text === '___') {
      blocks.push({ id: `b-${idx++}`, type: 'hr', en: '---', vi: '---' });
    } else if (/^#{1,6}\s+/.test(b.text) && !b.text.includes('\n')) {
      blocks.push({ id: `b-${idx++}`, type: 'heading', en: b.text, vi: '' });
    } else {
      blocks.push({ id: `b-${idx++}`, type: 'prose', en: b.text, vi: '' });
    }
  }
  return blocks;
}

export function buildTranscript(les) {
  const list = [];
  let idx = 0;

  const pushItem = (timestamp, en) => {
    const cleanEn = (en || '').trim();
    if (!cleanEn) return;
    const preVi =
      Array.isArray(les.transcript_vi) && typeof les.transcript_vi[idx] === 'string'
        ? les.transcript_vi[idx].trim()
        : '';
    list.push({
      id: `t-${idx}`,
      timestamp: timestamp || undefined,
      en: cleanEn,
      vi: preVi,
    });
    idx++;
  };

  if (Array.isArray(les.transcript_en) && les.transcript_en.length > 0) {
    for (const item of les.transcript_en) {
      if (typeof item === 'string') {
        pushItem(undefined, item);
      } else if (item && typeof item === 'object') {
        pushItem(item.timestamp, item.text || item.en || '');
      }
    }
  } else if (Array.isArray(les.youtube_transcript_en) && les.youtube_transcript_en.length > 0) {
    for (const item of les.youtube_transcript_en) {
      if (typeof item === 'string') {
        pushItem(undefined, item);
      }
    }
  }

  return list;
}

export function stripMarkdownForExcerpt(md) {
  if (!md) return '';
  return md
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/\[Widget:\s*[^|\]]+(?:\s*\|\s*([^\]]+))?\]/g, (_, t) => (t ? ` ${t} ` : ' '))
    .replace(/!\[[^\]]*\]\([^\)]*\)/g, ' ')
    .replace(/\[([^\]]+)\]\([^\)]*\)/g, '$1')
    .replace(/[#>*`_|-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function extractHeadings(md) {
  if (!md) return [];
  const out = [];
  for (const line of md.split('\n')) {
    const m = line.match(/^#{1,4}\s+(.+)$/);
    if (m) out.push(m[1].trim());
  }
  return out;
}

export function isStandaloneImageBlock(md) {
  return /^!\[[^\]]*\]\([^\)]+\)$/.test((md || '').trim());
}

export function isLessonPreTranslated(lesson) {
  if (lesson.quiz && Array.isArray(lesson.quiz.questions) && lesson.quiz.questions.length > 0) {
    return lesson.quiz.questions.every((q) => Boolean(q.textVi && q.textVi.trim()));
  }
  if (!lesson.titleVi || !lesson.titleVi.trim()) return false;
  const translatableBlocks = lesson.blocks.filter(
    (b) => (b.type === 'prose' || b.type === 'heading') && !isStandaloneImageBlock(b.en)
  );
  const totalItems = translatableBlocks.length + lesson.transcript.length;
  if (totalItems === 0) return true;
  const translatedBlocks = translatableBlocks.filter((b) => b.vi && b.vi.trim()).length;
  const translatedTr = lesson.transcript.filter((t) => t.vi && t.vi.trim()).length;
  return (translatedBlocks + translatedTr) / totalItems >= 0.8;
}

export function spliceAcademyImages(blocks, academyImages) {
  if (!Array.isArray(academyImages) || academyImages.length === 0) return blocks;
  const existingUrls = new Set();
  for (const b of blocks) {
    const matches = (b.en || '').matchAll(/!\[[^\]]*\]\(([^)\s]+)\)/g);
    for (const m of matches) existingUrls.add(m[1]);
  }

  const sorted = [...academyImages]
    .filter((img) => img && img.url && !existingUrls.has(img.url))
    .sort((a, b) => (a.after_block_index ?? 0) - (b.after_block_index ?? 0));

  if (sorted.length === 0) return blocks;

  const byPos = new Map();
  let imgCounter = 0;
  for (const img of sorted) {
    const pos = Math.min(blocks.length - 1, Math.max(-1, img.after_block_index ?? 0));
    if (!byPos.has(pos)) byPos.set(pos, []);
    const alt = String(img.alt || '').replace(/[\r\n]+/g, ' ').replace(/\[/g, '(').replace(/\]/g, ')').trim();
    byPos.get(pos).push({
      id: `img-${imgCounter++}`,
      type: 'prose',
      en: `![${alt}](${img.url})`,
      vi: '',
    });
  }

  const out = [];
  if (byPos.has(-1)) out.push(...byPos.get(-1));
  for (let i = 0; i < blocks.length; i++) {
    out.push(blocks[i]);
    if (byPos.has(i)) out.push(...byPos.get(i));
  }
  return out;
}
