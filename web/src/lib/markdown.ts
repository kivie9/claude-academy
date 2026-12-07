import type { LessonBlock, LessonData, LessonUserState } from '../types/academy';

export const STANDALONE_IMAGE_RE = /^!\[[^\]]*\]\([^)]+\)$/;

export function isStandaloneImageBlock(md: string): boolean {
  return STANDALONE_IMAGE_RE.test(md.trim());
}

export function isTranslatableBlock(block: LessonBlock): boolean {
  return (block.type === 'prose' || block.type === 'heading') && !isStandaloneImageBlock(block.en);
}

export function decodeHtmlAmp(text: string): string {
  return text.replace(/&amp;/g, '&');
}

export function buildBilingualMarkdownExport(
  courseTitle: string,
  lesson: LessonData,
  userState: LessonUserState
): string {
  const titleVi = userState.titleVi || lesson.titleVi || '*(Chưa dịch)*';
  const lines: string[] = [
    `# ${lesson.sectionIndex}.${lesson.index} — ${lesson.title}`,
    `**Tiêu đề (VI):** ${titleVi}`,
    '',
    `- **Khóa học:** ${courseTitle} · **Chương ${lesson.sectionIndex}:** ${lesson.sectionTitle}`,
    `- **Link bài học gốc:** ${lesson.url}`,
    '',
    '---',
    '',
    '## Nội dung bài học (Song ngữ EN / VI)',
    '',
  ];

  for (const b of lesson.blocks) {
    if (b.type === 'code') {
      lines.push(b.en, '');
    } else if (b.type === 'hr') {
      lines.push('---', '');
    } else if (b.type === 'heading') {
      const vi = (userState.blocksVi?.[b.id] ?? b.vi) || '*(VI: Chưa dịch tiêu đề)*';
      lines.push(b.en, vi, '');
    } else {
      const quoted = b.en
        .split('\n')
        .map((l) => (l.trim() ? `> ${l}` : '>'))
        .join('\n');
      const vi = (userState.blocksVi?.[b.id] ?? b.vi) || '*(Nhập bản dịch tiếng Việt tại đây)*';
      lines.push('> **EN:**', quoted, '', `**VI:** ${vi}`, '');
    }
  }

  if (lesson.quiz && lesson.quiz.questions.length > 0) {
    lines.push(
      `## Bộ câu hỏi ôn tập (${lesson.quiz.questions.length} câu · Đạt từ ${lesson.quiz.passingPercentage}%)`,
      ''
    );
    lesson.quiz.questions.forEach((q, idx) => {
      lines.push(`### Câu ${idx + 1}: ${q.textVi}`, `> **EN:** ${q.text}`, '');
      q.options.forEach((opt, oIdx) => {
        const letter = String.fromCharCode(65 + oIdx);
        const mark = opt.id === q.correctOptionId ? '[x]' : '[ ]';
        lines.push(`- ${mark} **${letter}.** ${opt.textVi} *(EN: ${opt.text})*`);
      });
      lines.push('', `**Giải thích (VI):** ${q.explanationVi}`, `**Explanation (EN):** ${q.explanationEn}`, '');
    });
  }

  if (lesson.transcript.length > 0) {
    lines.push('---', '', '## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)', '');
    for (const t of lesson.transcript) {
      const ts = t.timestamp ? ` [${t.timestamp}]` : '';
      const vi = (userState.transcriptVi?.[t.id] ?? t.vi) || '*(Nhập bản dịch tiếng Việt tại đây)*';
      lines.push(`> **EN${ts}:** ${t.en}`, '', `**VI${ts}:** ${vi}`, '');
    }
  }

  if (userState.notes && userState.notes.trim()) {
    lines.push('---', '', '## Ghi chú cá nhân', '', userState.notes.trim(), '');
  }

  return lines.join('\n');
}
