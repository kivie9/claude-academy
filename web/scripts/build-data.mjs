import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const WEB_DIR = path.resolve(__dirname, '..');
const COURSES_ROOT = path.resolve(WEB_DIR, '..', 'courses');
const OUT_DATA_DIR = path.join(WEB_DIR, 'public', 'data');
const OUT_COURSES_DIR = path.join(OUT_DATA_DIR, 'courses');

const ROADMAPS = [
  {
    id: 'daily-work',
    order: 1,
    title: 'Nhánh 1: Claude cho Công việc Hằng ngày & Đội nhóm',
    subtitle: 'Không cần biết lập trình — từ nền tảng sử dụng đến làm việc nhóm trên Slack và điều phối Human-Agent.',
    courseCodes: ['01', '04', '24', '06', '18', '26'],
  },
  {
    id: 'claude-code',
    order: 2,
    title: 'Nhánh 2: Lập trình viên Làm chủ Claude Code & AI-Native SDLC',
    subtitle: 'Agentic Loop, Plan Mode, CLAUDE.md, Agent Skills, Subagents, GitHub Actions và quy trình SDLC hiện đại.',
    courseCodes: ['02', '16', '17', '05', '25'],
  },
  {
    id: 'api-engineering',
    order: 3,
    title: 'Nhánh 3: Kỹ sư AI — Platform, Evals, Messages API, RAG & MCP',
    subtitle: 'Xây dựng ứng dụng AI production: đánh giá Evals, Tool Use nâng cao, RAG Hybrid, MCP và Cloud (Bedrock/Vertex).',
    courseCodes: ['03', '28', '27', '07', '08', '11', '12', '13'],
  },
  {
    id: 'enterprise',
    order: 4,
    title: 'Nhánh 4: Triển khai & Quản trị Cấp Doanh nghiệp',
    subtitle: 'Năm quyết định cốt lõi cho Enterprise Admins & Tech Leads: Structure, Access, Governance, Spend, Visibility.',
    courseCodes: ['23'],
  },
  {
    id: 'domain-fluency',
    order: 5,
    title: 'Nhánh 5: AI Fluency Chuyên biệt theo Lĩnh vực',
    subtitle: 'Ứng dụng khung 4D vào Builders, Sáng tạo nội dung, Doanh nghiệp nhỏ, Phi lợi nhuận và Giáo dục.',
    courseCodes: ['20', '22', '19', '15', '09', '10', '14', '21.01', '21.02'],
  },
];

const BREAKING_CHANGES = [
  {
    topic: 'Model mặc định trong khóa API',
    legacy: 'claude-sonnet-4-0 (đã ngừng hoạt động)',
    updated: 'claude-haiku-4-5, claude-sonnet-5 hoặc claude-opus-5-5',
  },
  {
    topic: 'Phiên bản Python SDK cho khóa 07',
    legacy: 'pip install anthropic',
    updated: 'pip install "anthropic<1" python-dotenv để chạy nguyên cú pháp bài cũ',
  },
  {
    topic: 'Google Vertex AI',
    legacy: 'Region cố định & SDK mặc định',
    updated: 'anthropic[vertex]<1, region="global", model claude-haiku-4-5@20251001',
  },
  {
    topic: 'AWS Bedrock',
    legacy: 'Model ID thế hệ 3.7 / 4 cũ',
    updated: 'Inference profile us.anthropic.claude-haiku-4-5-20251001-v1:0',
  },
  {
    topic: 'Extended Thinking & Temperature',
    legacy: 'thinking={"type":"enabled","budget_tokens":...} & temperature',
    updated: 'Claude 4.7+ / Claude 5 dùng Adaptive Thinking (budget_tokens & temperature cũ báo lỗi)',
  },
  {
    topic: 'Assistant Prefill',
    legacy: 'Điền sẵn role: "assistant" ở cuối messages',
    updated: 'Claude 4.6+ bỏ prefill; thay bằng Structured Outputs hoặc Strict Tool Use',
  },
  {
    topic: 'Prompt Caching tối thiểu',
    legacy: '1.024 tokens',
    updated: 'Trên claude-haiku-4-5, ngưỡng cache tối thiểu là 4.096 tokens',
  },
  {
    topic: 'MCP Python SDK & Spec 2026-07-28',
    legacy: 'pip install mcp[cli] & sampling / logging / roots',
    updated: 'Khóa 08 & 11 dùng mcp[cli]<2 (FastMCP); bản spec 2026-07-28 lược bỏ sampling, logging, roots & handshake cũ',
  },
  {
    topic: 'Claude Code /agents & Skills',
    legacy: 'Custom slash commands rời rạc',
    updated: 'Custom commands đã gộp vào Skills; wizard /agents từ v2.1.198+ tinh gọn hơn video',
  },
];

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

const PLACEHOLDER_RE = /^\*\((?:Nhập bản dịch|Chưa dịch|VI:\s*Chưa dịch)/i;

function extractExistingViFromBilingualMd(biPath) {
  if (!fs.existsSync(biPath)) return { titleVi: '', bodyVi: [], transcriptVi: [] };
  const txt = fs.readFileSync(biPath, 'utf8').replace(/\r\n/g, '\n');

  let titleVi = '';
  const mTitle = txt.match(/^\*\*Tiêu đề \(VI\):\*\*\s*(.+)$/m);
  if (mTitle && !PLACEHOLDER_RE.test(mTitle[1].trim())) {
    titleVi = mTitle[1].trim();
  }

  const bodyVi = [];
  const bodyMarker = '## Nội dung bài học (Song ngữ EN / VI)';
  const trMarker = '## Phụ đề / Lời giảng Video';
  const notesMarker = '## Ghi chú cá nhân';

  const bodyStart = txt.indexOf(bodyMarker);
  const trStart = txt.indexOf(trMarker);
  const notesStart = txt.indexOf(notesMarker);

  if (bodyStart !== -1) {
    const endIdx = trStart !== -1 ? trStart : notesStart !== -1 ? notesStart : txt.length;
    const chunk = txt.slice(bodyStart + bodyMarker.length, endIdx);
    const reVi = /^\*\*VI:\*\*\s*(.+)$/gm;
    let m;
    while ((m = reVi.exec(chunk)) !== null) {
      const val = m[1].trim();
      bodyVi.push(PLACEHOLDER_RE.test(val) ? '' : val);
    }
  }

  const transcriptVi = [];
  if (trStart !== -1) {
    const endIdx = notesStart !== -1 ? notesStart : txt.length;
    const chunk = txt.slice(trStart, endIdx);
    const reTrVi = /^\*\*VI(?:\s*\[[^\]]+\])?:\*\*\s*(.+)$/gm;
    let m;
    while ((m = reTrVi.exec(chunk)) !== null) {
      const val = m[1].trim();
      transcriptVi.push(PLACEHOLDER_RE.test(val) ? '' : val);
    }
  }

  return { titleVi, bodyVi, transcriptVi };
}

function buildTranscript(les, existingTrVi) {
  const list = [];
  let idx = 0;

  const pushItem = (timestamp, en) => {
    const cleanEn = (en || '').trim();
    if (!cleanEn) return;
    const preVi =
      Array.isArray(les.transcript_vi) && typeof les.transcript_vi[idx] === 'string'
        ? les.transcript_vi[idx].trim()
        : existingTrVi[idx] || '';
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

function stripMarkdownForExcerpt(md) {
  if (!md) return '';
  return md
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/!\[[^\]]*\]\([^\)]*\)/g, ' ')
    .replace(/\[([^\]]+)\]\([^\)]*\)/g, '$1')
    .replace(/[#>*`_|-]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

function extractHeadings(md) {
  if (!md) return [];
  const out = [];
  for (const line of md.split('\n')) {
    const m = line.match(/^#{1,4}\s+(.+)$/);
    if (m) out.push(m[1].trim());
  }
  return out;
}

function writeIfChanged(filePath, content) {
  const normalized = content.replace(/\r\n/g, '\n');
  if (fs.existsSync(filePath)) {
    const prev = fs.readFileSync(filePath, 'utf8').replace(/\r\n/g, '\n');
    if (prev === normalized) return false;
  }
  fs.mkdirSync(path.dirname(filePath), { recursive: true });
  fs.writeFileSync(filePath, normalized, 'utf8');
  return true;
}

function isStandaloneImageBlock(md) {
  return /^!\[[^\]]*\]\([^\)]+\)$/.test((md || '').trim());
}

function isLessonPreTranslated(lesson) {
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

function renderLessonViMarkdown(courseTitleVi, secTitleVi, secIndex, les, normalizedLesson) {
  const enBase = path.basename(les.en_file || '');
  const lines = [
    `# ${secIndex}.${les.index} — ${normalizedLesson.titleVi || normalizedLesson.title}`,
    '',
    `- **Khóa học:** ${courseTitleVi} · **Chương ${secIndex}:** ${secTitleVi}`,
    `- **Link bài học gốc:** ${normalizedLesson.url}`,
    enBase ? `- **Bản tiếng Anh gốc:** [\`${enBase}\`](./${enBase})` : '',
    '',
    '---',
    '',
  ].filter((x, i, arr) => !(x === '' && arr[i - 1] === '' && i > 0));

  if (normalizedLesson.academyUpdates.length > 0) {
    lines.push('> [!IMPORTANT]');
    lines.push('> **Cập nhật quan trọng từ Claude Academy (`academy.claude.com`):**');
    normalizedLesson.academyUpdates.forEach((upd, i) => {
      const viUpd = (normalizedLesson.academyUpdatesVi[i] || upd || '').trim();
      for (const ln of viUpd.split('\n')) {
        lines.push(ln.trim() ? `> ${ln}` : '>');
      }
    });
    lines.push('');
  }

  for (const b of normalizedLesson.blocks) {
    if (b.type === 'hr') {
      lines.push('---', '');
    } else if (b.type === 'code' || isStandaloneImageBlock(b.en)) {
      lines.push(b.en, '');
    } else {
      lines.push((b.vi && b.vi.trim()) ? b.vi : b.en, '');
    }
  }

  if (normalizedLesson.transcript.length > 0) {
    lines.push('---', '', '## Phụ đề / Lời giảng Video', '');
    for (const t of normalizedLesson.transcript) {
      const prefix = t.timestamp ? `**[${t.timestamp}]** ` : '';
      lines.push(`${prefix}${(t.vi && t.vi.trim()) ? t.vi : t.en}`, '');
    }
  }

  return lines.join('\n').trimEnd() + '\n';
}

function renderLessonBilingualMarkdown(courseTitle, secTitle, secIndex, les, normalizedLesson) {
  const enBase = path.basename(les.en_file || '');
  const lines = [
    `# ${secIndex}.${les.index} — ${normalizedLesson.title}`,
    `**Tiêu đề (VI):** ${normalizedLesson.titleVi || '*(Chưa dịch)*'}`,
    '',
    `- **Khóa học:** ${courseTitle} · **Chương ${secIndex}:** ${secTitle}`,
    `- **Link bài học gốc:** ${normalizedLesson.url}`,
    enBase ? `- **Bản tiếng Anh nguyên gốc:** [\`${enBase}\`](./${enBase})` : '',
    '',
    '---',
    '',
  ].filter(Boolean);

  if (normalizedLesson.academyUpdates.length > 0) {
    lines.push('> [!IMPORTANT]');
    lines.push('> **Cập nhật quan trọng từ Claude Academy mới (`academy.claude.com`):**');
    normalizedLesson.academyUpdates.forEach((upd) => {
      for (const ln of String(upd).split('\n')) {
        lines.push(ln.trim() ? `> ${ln}` : '>');
      }
    });
    const viUpds = normalizedLesson.academyUpdatesVi
      .map((u) => (u || '').trim())
      .filter(Boolean);
    lines.push('', `**Bản dịch ghi chú cập nhật (VI):** ${viUpds.length ? viUpds.join('\n\n') : '*(Nhập bản dịch tiếng Việt tại đây)*'}`, '');
  }

  lines.push('## Nội dung bài học (Song ngữ EN / VI)', '');

  for (const b of normalizedLesson.blocks) {
    if (b.type === 'code' || isStandaloneImageBlock(b.en)) {
      lines.push(b.en, '');
    } else if (b.type === 'hr') {
      lines.push('---', '');
    } else if (b.type === 'heading') {
      lines.push(b.en, (b.vi && b.vi.trim()) ? b.vi : '*(VI: Chưa dịch tiêu đề)*', '');
    } else {
      const quoted = b.en
        .split('\n')
        .map((l) => (l.trim() ? `> ${l}` : '>'))
        .join('\n');
      const vi = (b.vi && b.vi.trim()) ? b.vi : '*(Nhập bản dịch tiếng Việt tại đây)*';
      lines.push('> **EN:**', quoted, '', `**VI:** ${vi}`, '');
    }
  }

  if (normalizedLesson.transcript.length > 0) {
    lines.push('---', '', '## Phụ đề / Lời giảng Video (Transcript Song ngữ EN / VI)', '');
    for (const t of normalizedLesson.transcript) {
      const ts = t.timestamp ? ` [${t.timestamp}]` : '';
      const vi = (t.vi && t.vi.trim()) ? t.vi : '*(Nhập bản dịch tiếng Việt tại đây)*';
      lines.push(`> **EN${ts}:** ${t.en}`, '', `**VI${ts}:** ${vi}`, '');
    }
  }

  return lines.join('\n').trimEnd() + '\n';
}

function renderCourseOverviewVi(course) {
  const lines = [
    `# ${course.titleVi || course.title}`,
    `**Tên gốc (EN):** ${course.title}`,
    '',
    `- **Mã khóa:** ${course.code}`,
    `- **Link khóa học gốc:** ${course.url}`,
    `- **Nhóm chủ đề:** ${course.category}`,
    `- **Nội dung:** **${course.totalSections} chương · ${course.totalLessons} bài học**`,
    `- **Bản song ngữ:** [\`overview.bilingual.md\`](./overview.bilingual.md)`,
    '',
    '---',
    '',
  ];

  if (course.taglineVi || course.tagline) {
    lines.push('## Tóm tắt', '', course.taglineVi || course.tagline, '');
  }

  const aboutList = course.aboutVi.length ? course.aboutVi : course.about;
  if (aboutList.length) {
    lines.push('## Giới thiệu khóa học', '');
    for (const p of aboutList) lines.push(p, '');
  }

  const objList = course.learningObjectivesVi.length ? course.learningObjectivesVi : course.learningObjectives;
  if (objList.length) {
    lines.push('## Mục tiêu học tập', '');
    for (const obj of objList) lines.push(`- ${obj}`);
    lines.push('');
  }

  const preList = course.prerequisitesVi.length ? course.prerequisitesVi : course.prerequisites;
  if (preList.length) {
    lines.push('## Yêu cầu kiến thức', '');
    for (const pre of preList) lines.push(`- ${pre}`);
    lines.push('');
  }

  const audList = course.audienceVi.length ? course.audienceVi : course.audience;
  if (audList.length) {
    lines.push('## Đối tượng phù hợp', '');
    for (const a of audList) lines.push(`- ${a}`);
    lines.push('');
  }

  lines.push('## Đề cương chi tiết', '');
  for (const sec of course.sections) {
    lines.push(`### Chương ${sec.index}: ${sec.titleVi || sec.title} (${sec.lessonCount} bài)`, '');
    if (sec.summaryVi || sec.summary) {
      lines.push(sec.summaryVi || sec.summary, '');
    }
    lines.push('| # | Bài học (VI) | Tên gốc (EN) | Tài liệu |');
    lines.push('|---|---|---|---|');
    for (const les of sec.lessons) {
      const viLink = les.viRelPath ? `[\`Đọc tiếng Việt\`](./${les.viRelPath})` : '—';
      lines.push(`| ${sec.index}.${les.index} | ${les.titleVi || les.title} | ${les.title} | ${viLink} |`);
    }
    lines.push('');
  }

  return lines.join('\n').trimEnd() + '\n';
}

function main() {
  const masterCatalogPath = path.join(COURSES_ROOT, 'catalog.json');
  if (!fs.existsSync(masterCatalogPath)) {
    throw new Error(`Missing master catalog.json at ${masterCatalogPath}`);
  }
  const masterCatalog = JSON.parse(fs.readFileSync(masterCatalogPath, 'utf8'));

  const taxonomyPath = path.join(COURSES_ROOT, 'taxonomy.json');
  const rawTaxonomy = fs.existsSync(taxonomyPath)
    ? JSON.parse(fs.readFileSync(taxonomyPath, 'utf8'))
    : { certifications: [], roles: [], role_guides: [] };

  const courseCertsBySlug = new Map();
  const courseRolesBySlug = new Map();
  const registerSlugAlias = (map, slug, id) => {
    if (!map.has(slug)) map.set(slug, []);
    const arr = map.get(slug);
    if (!arr.includes(id)) arr.push(id);
  };
  for (const cert of rawTaxonomy.certifications || []) {
    for (const ref of cert.courses || []) {
      registerSlugAlias(courseCertsBySlug, ref.slug, cert.id);
      if (ref.slug === 'deploying-claude-enterprise-with-confidence-the-five-decisions-that-shape-your-rollout') {
        registerSlugAlias(courseCertsBySlug, 'deploying-claude-enterprise-with-confidence', cert.id);
      }
    }
  }
  for (const role of rawTaxonomy.roles || []) {
    for (const ref of role.courses || []) {
      registerSlugAlias(courseRolesBySlug, ref.slug, role.id);
      if (ref.slug === 'deploying-claude-enterprise-with-confidence-the-five-decisions-that-shape-your-rollout') {
        registerSlugAlias(courseRolesBySlug, 'deploying-claude-enterprise-with-confidence', role.id);
      }
    }
  }

  fs.rmSync(OUT_DATA_DIR, { recursive: true, force: true });
  fs.mkdirSync(OUT_COURSES_DIR, { recursive: true });

  // Flatten all 29 course directories in catalog order
  const flatCourseSpecs = [];
  for (const entry of masterCatalog.entries) {
    if (entry.type === 'course') {
      flatCourseSpecs.push({
        courseId: entry.folder,
        code: entry.course.code,
        courseDir: path.join(COURSES_ROOT, entry.folder),
        isNewOnAcademy: entry.course.source_platform === 'academy.claude.com',
        pathTitle: null,
      });
    } else if (entry.type === 'learning_path') {
      for (const sub of entry.courses) {
        flatCourseSpecs.push({
          courseId: `${entry.code}-${sub.folder_name}`,
          code: `${entry.code}.${sub.code}`,
          courseDir: path.join(COURSES_ROOT, entry.folder, sub.folder_name),
          isNewOnAcademy: false,
          pathTitle: entry.title,
        });
      }
    }
  }

  const catalogCourses = [];
  const searchIndex = [];
  const updatesIndex = [];
  let totalLessons = 0;
  let totalTranscripts = 0;
  let totalUpdates = 0;
  let totalPreTranslatedLessons = 0;
  let generatedViFiles = 0;

  for (const spec of flatCourseSpecs) {
    const cJsonPath = path.join(spec.courseDir, 'course.json');
    if (!fs.existsSync(cJsonPath)) {
      throw new Error(`Missing course.json: ${cJsonPath}`);
    }
    const rawCourse = JSON.parse(fs.readFileSync(cJsonPath, 'utf8'));
    const trPath = path.join(spec.courseDir, 'translations.vi.json');
    const tr = fs.existsSync(trPath) ? JSON.parse(fs.readFileSync(trPath, 'utf8')) : null;
    const trCourse = tr?.course || {};
    const trSections = tr?.sections || {};
    const trLessons = tr?.lessons || {};

    const courseTitleVi = (trCourse.titleVi || rawCourse.title_vi || '').trim();
    const normalizedSections = [];
    const overviewSections = [];
    let courseTranscriptCount = 0;
    let courseUpdatesCount = 0;
    let coursePreTranslatedCount = 0;

    for (const sec of rawCourse.sections || []) {
      const trSec = trSections[String(sec.index)] || {};
      const secTitleVi = (trSec.titleVi || sec.title_vi || '').trim();
      const secSummaryVi = (trSec.summaryVi || sec.summary_vi || '').trim();
      const normalizedLessons = [];
      const overviewLessons = [];

      for (const les of sec.lessons || []) {
        totalLessons++;
        const sPad = String(sec.index).padStart(2, '0');
        const lPad = String(les.index).padStart(2, '0');
        const lessonSlug = `${sPad}-${lPad}-${les.slug || 'lesson'}`;
        const trLes = trLessons[lessonSlug] || null;

        const biFilePath = les.bilingual_file ? path.join(spec.courseDir, les.bilingual_file) : '';
        const existingVi = extractExistingViFromBilingualMd(biFilePath);

        const youtubeId = extractYoutubeId(les.video_url, les.markdown_en);
        const cleanedMd = cleanMarkdownForReader(les.markdown_en || '', Boolean(youtubeId));
        const blocks = splitMarkdownBlocks(cleanedMd);

        // Apply translations from translations.vi.json (primary) or existing .bilingual.md
        let viNonCodeIdx = 0;
        for (const blk of blocks) {
          if (blk.type === 'heading' || blk.type === 'prose') {
            const fromTr = trLes?.blocks?.[blk.id];
            if (typeof fromTr === 'string' && fromTr.trim()) {
              blk.vi = fromTr.trim();
            } else if (blk.type === 'prose' && existingVi.bodyVi[viNonCodeIdx]) {
              blk.vi = existingVi.bodyVi[viNonCodeIdx];
            }
          }
          if (blk.type === 'prose') {
            viNonCodeIdx++;
          }
        }

        const transcript = buildTranscript(les, existingVi.transcriptVi);
        if (trLes?.transcript) {
          for (const trItem of transcript) {
            const fromTr = trLes.transcript[trItem.id];
            if (typeof fromTr === 'string' && fromTr.trim()) {
              trItem.vi = fromTr.trim();
            }
          }
        }

        if (transcript.length > 0 || les.srt_file) {
          courseTranscriptCount++;
          totalTranscripts++;
        }

        const academyUpdates = Array.isArray(les.academy_updates) ? les.academy_updates : [];
        const academyUpdatesVi = Array.isArray(trLes?.academyUpdatesVi)
          ? trLes.academyUpdatesVi
          : [];
        if (academyUpdates.length > 0) {
          courseUpdatesCount += academyUpdates.length;
          totalUpdates += academyUpdates.length;
          updatesIndex.push({
            courseId: spec.courseId,
            courseCode: spec.code,
            courseTitle: rawCourse.title,
            sectionTitle: sec.title,
            lessonSlug,
            lessonTitle: les.title,
            updates: academyUpdates,
          });
        }

        const normalizedLesson = {
          index: les.index,
          globalIndex: les.global_index,
          sectionIndex: sec.index,
          sectionTitle: sec.title,
          sectionTitleVi: secTitleVi,
          slug: lessonSlug,
          title: les.title,
          titleVi: (trLes?.titleVi || les.title_vi || existingVi.titleVi || '').trim(),
          url: les.academy_url || les.url || '',
          skilljarUrl: les.url || '',
          isQuiz: Boolean(les.is_quiz),
          youtubeId,
          videoLabels: Array.isArray(les.video_labels) ? les.video_labels : [],
          attachments: Array.isArray(les.attachments) ? les.attachments : [],
          academyUpdates,
          academyUpdatesVi,
          blocks,
          transcript,
        };

        if (isLessonPreTranslated(normalizedLesson)) {
          coursePreTranslatedCount++;
          totalPreTranslatedLessons++;
        }

        // Write standalone .vi.md and updated .bilingual.md when lesson translation exists
        let viRelPath = '';
        if (
          trLes &&
          les.en_file &&
          (normalizedLesson.titleVi ||
            blocks.some((b) => (b.type === 'prose' || b.type === 'heading') && b.vi) ||
            transcript.some((t) => t.vi))
        ) {
          viRelPath = les.en_file.replace(/\.en\.md$/i, '.vi.md');
          const viFullPath = path.join(spec.courseDir, viRelPath);
          const viContent = renderLessonViMarkdown(
            courseTitleVi || rawCourse.title,
            secTitleVi || sec.title,
            sec.index,
            les,
            normalizedLesson
          );
          if (writeIfChanged(viFullPath, viContent)) generatedViFiles++;

          if (biFilePath) {
            const biContent = renderLessonBilingualMarkdown(
              rawCourse.title,
              sec.title,
              sec.index,
              les,
              normalizedLesson
            );
            writeIfChanged(biFilePath, biContent);
          }
        }

        normalizedLessons.push(normalizedLesson);
        overviewLessons.push({
          index: les.index,
          title: les.title,
          titleVi: normalizedLesson.titleVi,
          viRelPath,
        });

        searchIndex.push({
          courseId: spec.courseId,
          courseCode: spec.code,
          courseTitle: rawCourse.title,
          courseTitleVi,
          category: rawCourse.category,
          sectionIndex: sec.index,
          sectionTitle: sec.title,
          sectionTitleVi: secTitleVi,
          lessonIndex: les.index,
          lessonSlug,
          lessonTitle: les.title,
          lessonTitleVi: normalizedLesson.titleVi,
          headings: extractHeadings(cleanedMd),
          excerpt: stripMarkdownForExcerpt(cleanedMd).slice(0, 220),
          hasVideo: Boolean(youtubeId || normalizedLesson.videoLabels.length),
          hasTranscript: transcript.length > 0,
          hasUpdates: academyUpdates.length > 0,
          isQuiz: normalizedLesson.isQuiz,
          isPartner: Boolean(
            rawCourse.access_tier === 'partner' ||
              rawCourse.source_platform === 'anthropic-partners.skilljar.com'
          ),
        });
      }

      normalizedSections.push({
        index: sec.index,
        title: sec.title,
        titleVi: secTitleVi,
        summary: sec.summary || '',
        summaryVi: secSummaryVi,
        lessonCount: normalizedLessons.length,
        lessons: normalizedLessons,
      });
      overviewSections.push({
        index: sec.index,
        title: sec.title,
        titleVi: secTitleVi,
        summary: sec.summary || '',
        summaryVi: secSummaryVi,
        lessonCount: normalizedLessons.length,
        lessons: overviewLessons,
      });
    }

    const firstLessonSlug =
      normalizedSections[0]?.lessons[0]?.slug || '';

    const isPartner = Boolean(
      rawCourse.access_tier === 'partner' ||
        rawCourse.source_platform === 'anthropic-partners.skilljar.com'
    );

    const normalizedCourse = {
      id: spec.courseId,
      code: spec.code,
      slug: rawCourse.slug,
      title: rawCourse.title,
      titleVi: courseTitleVi,
      category: rawCourse.category,
      pathTitle: spec.pathTitle,
      isNewOnAcademy: spec.isNewOnAcademy,
      sourcePlatform: rawCourse.source_platform || 'anthropic.skilljar.com',
      isPartner,
      certifications: courseCertsBySlug.get(rawCourse.slug) || [],
      roles: courseRolesBySlug.get(rawCourse.slug) || [],
      url: rawCourse.url,
      stats: rawCourse.stats || {},
      tagline: rawCourse.tagline || '',
      taglineVi: (trCourse.taglineVi || rawCourse.tagline_vi || '').trim(),
      about: Array.isArray(rawCourse.about) ? rawCourse.about : [],
      aboutVi: Array.isArray(trCourse.aboutVi) && trCourse.aboutVi.length
        ? trCourse.aboutVi
        : Array.isArray(rawCourse.about_vi) ? rawCourse.about_vi : [],
      learningObjectives: Array.isArray(rawCourse.learning_objectives) ? rawCourse.learning_objectives : [],
      learningObjectivesVi: Array.isArray(trCourse.learningObjectivesVi) && trCourse.learningObjectivesVi.length
        ? trCourse.learningObjectivesVi
        : Array.isArray(rawCourse.learning_objectives_vi) ? rawCourse.learning_objectives_vi : [],
      prerequisites: Array.isArray(rawCourse.prerequisites) ? rawCourse.prerequisites : [],
      prerequisitesVi: Array.isArray(trCourse.prerequisitesVi) && trCourse.prerequisitesVi.length
        ? trCourse.prerequisitesVi
        : Array.isArray(rawCourse.prerequisites_vi) ? rawCourse.prerequisites_vi : [],
      audience: Array.isArray(rawCourse.audience) ? rawCourse.audience : [],
      audienceVi: Array.isArray(trCourse.audienceVi) && trCourse.audienceVi.length
        ? trCourse.audienceVi
        : Array.isArray(rawCourse.audience_vi) ? rawCourse.audience_vi : [],
      totalSections: normalizedSections.length,
      totalLessons: normalizedSections.reduce((acc, s) => acc + s.lessons.length, 0),
      totalTranscripts: courseTranscriptCount,
      totalUpdates: courseUpdatesCount,
      preTranslatedLessons: coursePreTranslatedCount,
      firstLessonSlug,
      sections: normalizedSections,
    };

    if (courseTitleVi) {
      const overviewViContent = renderCourseOverviewVi({
        ...normalizedCourse,
        sections: overviewSections,
      });
      writeIfChanged(path.join(spec.courseDir, 'overview.vi.md'), overviewViContent);
    }

    fs.writeFileSync(
      path.join(OUT_COURSES_DIR, `${spec.courseId}.json`),
      JSON.stringify(normalizedCourse),
      'utf8'
    );

    const { sections: _omit, ...courseSummary } = normalizedCourse;
    courseSummary.sectionTitles = normalizedSections.map((s) => ({
      index: s.index,
      title: s.title,
      titleVi: s.titleVi,
      lessonCount: s.lessonCount,
    }));
    catalogCourses.push(courseSummary);
  }

  const courseBySlug = new Map(catalogCourses.map((c) => [c.slug, c]));
  if (courseBySlug.has('deploying-claude-enterprise-with-confidence')) {
    courseBySlug.set(
      'deploying-claude-enterprise-with-confidence-the-five-decisions-that-shape-your-rollout',
      courseBySlug.get('deploying-claude-enterprise-with-confidence')
    );
  }
  const resolveTrackCourses = (refs) =>
    (refs || [])
      .map((ref) => {
        const c = courseBySlug.get(ref.slug);
        if (!c) return null;
        return {
          courseId: c.id,
          code: c.code,
          slug: c.slug,
          title: c.title,
          titleVi: c.titleVi || '',
          isPartner: Boolean(c.isPartner),
        };
      })
      .filter(Boolean);

  const cleanTaxonomyDesc = (desc) => (desc && desc !== 'Header Navigation' ? desc : '');

  const certifications = (rawTaxonomy.certifications || []).map((cert) => {
    const courses = resolveTrackCourses(cert.courses);
    return {
      id: cert.id,
      title: cert.title,
      titleVi: cert.title_vi || cert.title,
      role: cert.role,
      level: cert.level,
      url: cert.url,
      examUrl: cert.exam_url || null,
      description: cleanTaxonomyDesc(cert.description),
      descriptionVi: cert.description_vi || '',
      courseCount: courses.length,
      courses,
    };
  });

  const roles = (rawTaxonomy.roles || []).map((role) => {
    const courses = resolveTrackCourses(role.courses);
    return {
      id: role.id,
      title: role.title,
      titleVi: role.title_vi || role.title,
      url: role.url,
      description: cleanTaxonomyDesc(role.description),
      descriptionVi: role.description_vi || '',
      targetCertifications: Array.isArray(role.target_certifications) ? role.target_certifications : [],
      courseCount: courses.length,
      courses,
    };
  });

  const roleGuides = (rawTaxonomy.role_guides || []).map((g) => ({
    id: g.id,
    title: g.title,
    titleVi: g.title_vi || g.title,
    url: g.url,
    recommendedRole: g.recommended_role,
    descriptionVi: g.description_vi || '',
  }));

  const outCatalog = {
    generatedAt: new Date().toISOString(),
    totalCourses: catalogCourses.length,
    totalLessons,
    totalTranscripts,
    totalUpdates,
    totalPreTranslatedLessons,
    roadmaps: ROADMAPS,
    certifications,
    roles,
    roleGuides,
    breakingChanges: BREAKING_CHANGES,
    courses: catalogCourses,
  };

  fs.writeFileSync(path.join(OUT_DATA_DIR, 'catalog.json'), JSON.stringify(outCatalog), 'utf8');
  fs.writeFileSync(path.join(OUT_DATA_DIR, 'search-index.json'), JSON.stringify(searchIndex), 'utf8');
  fs.writeFileSync(path.join(OUT_DATA_DIR, 'updates-index.json'), JSON.stringify(updatesIndex), 'utf8');

  console.log(
    `[build-data] Compiled ${catalogCourses.length} courses, ${totalLessons} lessons (${totalPreTranslatedLessons} pre-translated VI), ${totalTranscripts} transcript-enabled lessons, ${totalUpdates} SDK/model update callouts; wrote ${generatedViFiles} .vi.md files.`
  );
}

main();
