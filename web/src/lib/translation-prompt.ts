import type { LessonData, LessonUserState } from '../types/academy';

export function buildClaudeTranslationPrompt(lesson: LessonData): string {
  const payload: {
    lessonTitle: string;
    blocks: Record<string, string>;
    transcript: Record<string, string>;
  } = {
    lessonTitle: lesson.title,
    blocks: {},
    transcript: {},
  };

  for (const b of lesson.blocks) {
    if (
      (b.type === 'prose' || b.type === 'heading') &&
      !/^!\[[^\]]*\]\([^\)]+\)$/.test(b.en.trim())
    ) {
      payload.blocks[b.id] = b.en;
    }
  }
  for (const t of lesson.transcript) {
    payload.transcript[t.id] = t.en;
  }

  return [
    'Bạn là biên dịch viên kỹ thuật chuyên về AI và Kỹ thuật Phần mềm (AI/Software Engineering).',
    'Hãy dịch nội dung bài học Claude Academy dưới đây từ tiếng Anh sang tiếng Việt theo đúng các nguyên tắc sau:',
    '- Giọng văn tự nhiên, mạch lạc, súc tích theo văn phong tài liệu đào tạo dành cho người Việt — KHÔNG dịch từng từ (word-by-word), xưng hô là "bạn", giữ nguyên đầy đủ ý nghĩa gốc.',
    '- Giữ nguyên thuật ngữ chuyên ngành AI/Dev quen thuộc (prompt, token, context window, agentic loop, tool call, tool use, tool schema, MCP server, MCP client, subagent, skill, hook, eval, RAG, CLI, SDK, API, repository, pull request, issue, commit, terminal, codebase...) và tên sản phẩm/tính năng Anthropic (Claude, Claude.ai, Claude Code, Claude Tag, Claude Design, Constitutional AI, Projects, Artifacts, Skills, Connectors, Thinking, Learning mode, Plan mode, Auto-accept, Auto mode...). Có thể mở ngoặc chú thích ngắn gọn bằng tiếng Việt ở lần đầu xuất hiện khái niệm trọng tâm.',
    '- Bảo toàn toàn bộ định dạng Markdown (#, ##, ###, -, **, *, ``, bảng, callout), giữ nguyên toàn bộ URL trong link [nhãn](url), KHÔNG dịch code snippet, câu lệnh shell, tên biến/hàm, đường dẫn file, hoặc model ID.',
    '',
    'CHỈ TRẢ VỀ MỘT KHỐI JSON HỢP LỆ (không thêm giải thích ngoài JSON) theo đúng cấu trúc sau:',
    '```json',
    '{',
    '  "titleVi": "Bản dịch tiêu đề bài học",',
    '  "blocks": {',
    '    "b-0": "Bản dịch Markdown tương ứng cho b-0 (giữ nguyên định dạng #, -, **, ``)"',
    '  },',
    '  "transcript": {',
    '    "t-0": "Bản dịch lời giảng video tương ứng cho t-0"',
    '  }',
    '}',
    '```',
    '',
    'Dữ liệu cần dịch:',
    '```json',
    JSON.stringify(payload, null, 2),
    '```',
  ].join('\n');
}

export function parseTranslationJsonResponse(rawInput: string): {
  titleVi?: string;
  blocks?: Record<string, string>;
  transcript?: Record<string, string>;
} {
  let cleaned = rawInput.trim();
  // Strip optional markdown code fences
  const fenceMatch = cleaned.match(/```(?:json)?\s*([\s\S]*?)```/i);
  if (fenceMatch) {
    cleaned = fenceMatch[1].trim();
  }
  const parsed = JSON.parse(cleaned);
  if (!parsed || typeof parsed !== 'object') {
    throw new Error('Dữ liệu JSON không hợp lệ.');
  }
  return {
    titleVi: typeof parsed.titleVi === 'string' ? parsed.titleVi : undefined,
    blocks:
      parsed.blocks && typeof parsed.blocks === 'object' ? parsed.blocks : undefined,
    transcript:
      parsed.transcript && typeof parsed.transcript === 'object'
        ? parsed.transcript
        : undefined,
  };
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
