import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const WEB_DIR = path.resolve(__dirname, '..');
const COURSES_ROOT = path.resolve(WEB_DIR, '..', 'courses');

const ACADEMY_ORIGIN = 'https://academy.claude.com';

const ACADEMY_TO_LOCAL_COURSE = {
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
  'ai-capabilities-and-limitations': '18-ai-capabilities-and-limitations',
  'ai-fluency-for-small-businesses': '19-ai-fluency-for-small-businesses',
  'ai-fluency-for-builders': '20-ai-fluency-for-builders',
  'ai-fluency-for-k-12-educators': '21-path-ai-fluency-for-pk-12-educators/01-ai-fluency-for-pk12-educators',
  'ai-fluency-for-creative-work': '22-ai-fluency-for-creative-work',
  'deploying-claude-enterprise-with-confidence': '23-deploying-claude-enterprise-with-confidence',
  'introduction-to-claude-tag': '24-introduction-to-claude-tag',
  'building-effective-human-agent-teams': '26-building-effective-human-agent-teams',
  'tool-use-with-the-messages-api': '27-tool-use-with-the-messages-api',
  'introduction-to-evals': '28-introduction-to-evals',
};

async function fetchText(url) {
  const res = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0' } });
  if (!res.ok) {
    throw new Error(`HTTP ${res.status} fetching ${url}`);
  }
  return res.text();
}

function extractBalanced(src, startIdx, openCh = '{', closeCh = '}') {
  let depth = 0;
  let inStr = false;
  let esc = false;
  for (let i = startIdx; i < src.length; i++) {
    const ch = src[i];
    if (inStr) {
      if (esc) esc = false;
      else if (ch === '\\') esc = true;
      else if (ch === inStr) inStr = false;
    } else {
      if (ch === '"' || ch === "'" || ch === '`') inStr = ch;
      else if (ch === openCh) depth++;
      else if (ch === closeCh) {
        depth--;
        if (depth === 0) return src.slice(startIdx, i + 1);
      }
    }
  }
  throw new Error(`Unbalanced ${openCh}${closeCh} starting at ${startIdx}`);
}

function parseExportsMap(js) {
  const map = new Map();
  const exportMatches = [...js.matchAll(/export\s*\{([^}]+)\}/g)];
  for (const m of exportMatches) {
    for (const part of m[1].split(',')) {
      const trimmed = part.trim();
      if (!trimmed) continue;
      const asMatch = trimmed.match(/^([A-Za-z0-9_$]+)\s+as\s+([A-Za-z0-9_$]+)$/);
      if (asMatch) {
        map.set(asMatch[2], asMatch[1]);
      } else {
        map.set(trimmed, trimmed);
      }
    }
  }
  return map;
}

function escapeRegExp(str) {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function extractQuizFrontmatter(chunkJs, exportName) {
  const exportsMap = parseExportsMap(chunkJs);
  const localCompVar = exportsMap.get(exportName) || exportName;

  const compRe = new RegExp(
    `(?:^|[,;\\n])\\s*${escapeRegExp(localCompVar)}\\s*=\\s*e\\(\\{frontmatter:\\(\\)\\s*=>\\s*([A-Za-z0-9_$]+)`
  );
  const compMatch = chunkJs.match(compRe);
  if (!compMatch) {
    throw new Error(`Could not find component ${localCompVar} (export ${exportName}) frontmatter binding`);
  }
  const fmVar = compMatch[1];

  const fmRe = new RegExp(`(?:^|[,;\\n])\\s*${escapeRegExp(fmVar)}\\s*=\\s*\\{`);
  const fmMatch = chunkJs.match(fmRe);
  if (!fmMatch) {
    throw new Error(`Could not find frontmatter variable ${fmVar}`);
  }
  const braceStart = fmMatch.index + fmMatch[0].length - 1;
  const objSrc = extractBalanced(chunkJs, braceStart, '{', '}');
  return Function(`"use strict"; return (${objSrc});`)();
}

function normalizeTitle(t) {
  return (t || '')
    .toLowerCase()
    .replace(/&amp;/g, '&')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

function lessonFullSlug(secIndex, les) {
  const sPad = String(secIndex).padStart(2, '0');
  const lPad = String(les.index).padStart(2, '0');
  return `${sPad}-${lPad}-${les.slug || 'lesson'}`;
}

function isQuizCandidateLesson(les) {
  return (
    Boolean(les.is_quiz) ||
    /quiz|certificate|final assessment|assessment on mcp/i.test(les.title || '') ||
    /quiz|certificate|assessment/i.test(les.academy_url || '')
  );
}

function matchQuizzesToLocalLessons(courseJson, fetchedQuizzes) {
  const candidates = [];
  for (const sec of courseJson.sections || []) {
    for (const les of sec.lessons || []) {
      if (isQuizCandidateLesson(les)) {
        candidates.push({ sec, les, fullSlug: lessonFullSlug(sec.index, les) });
      }
    }
  }

  if (candidates.length !== fetchedQuizzes.length) {
    throw new Error(
      `Quiz count mismatch for ${courseJson.slug}: local candidates=${candidates.length} (${candidates.map((c) => c.fullSlug).join(', ')}), fetched=${fetchedQuizzes.length}`
    );
  }

  if (fetchedQuizzes.length === 1) {
    return [{ candidate: candidates[0], quiz: fetchedQuizzes[0] }];
  }

  const used = new Set();
  const pairs = [];
  for (const fq of fetchedQuizzes) {
    const targetNorm = normalizeTitle(fq.title);
    let idx = candidates.findIndex(
      (c, i) => !used.has(i) && normalizeTitle(c.les.title) === targetNorm
    );
    if (idx === -1) {
      // Fallback: match by first unused candidate in order
      idx = candidates.findIndex((_, i) => !used.has(i));
    }
    if (idx === -1) {
      throw new Error(`Unable to match quiz "${fq.title}" in ${courseJson.slug}`);
    }
    used.add(idx);
    pairs.push({ candidate: candidates[idx], quiz: fq });
  }
  return pairs;
}

function mergeExistingQuiz(existingQuiz, incomingQuiz) {
  const prevById = new Map();
  for (const q of existingQuiz?.questions || []) {
    prevById.set(q.id, q);
  }

  const mergedQuestions = incomingQuiz.questions.map((q) => {
    const prevQ = prevById.get(q.id);
    const prevOptById = new Map((prevQ?.options || []).map((o) => [o.id, o]));
    return {
      id: q.id,
      text: q.text,
      textVi: prevQ?.textVi || '',
      multipleAnswers: Boolean(q.multipleAnswers),
      options: q.options.map((o) => ({
        id: o.id,
        text: o.text,
        textVi: prevOptById.get(o.id)?.textVi || '',
      })),
      correctOptionId: prevQ?.correctOptionId || '',
      explanationEn: prevQ?.explanationEn || '',
      explanationVi: prevQ?.explanationVi || '',
    };
  });

  return {
    quizId: incomingQuiz.quizId,
    source: incomingQuiz.source,
    title: incomingQuiz.title,
    titleVi: existingQuiz?.titleVi || '',
    academyUrl: incomingQuiz.academyUrl,
    passingPercentage: incomingQuiz.passingPercentage,
    durationMinutes: incomingQuiz.durationMinutes,
    questions: mergedQuestions,
  };
}

function parsePartnerP01Quiz() {
  const p01Dir = path.join(COURSES_ROOT, 'P01-claude-platform-model-foundations');
  const coursePath = path.join(p01Dir, 'course.json');
  const quizzesPath = path.join(p01Dir, 'quizzes.json');
  const courseJson = JSON.parse(fs.readFileSync(coursePath, 'utf8'));

  const sec = (courseJson.sections || []).find((s) => s.index === 8);
  const les = sec?.lessons?.[0];
  if (!les) {
    throw new Error('Could not find P01 section 8 lesson 1');
  }

  const fullSlug = lessonFullSlug(sec.index, les);
  const md = (les.markdown_en || '').replace(/\r\n/g, '\n');
  const qBlocks = md.split(/\n(?=Q\d+\n)/).filter((b) => /^Q\d+\n/.test(b));

  const questions = qBlocks.map((blk, i) => {
    const lines = blk.split('\n').map((l) => l.trim()).filter(Boolean);
    const qNum = i + 1;
    // lines[0] is "Q1"
    const optStart = lines.findIndex((l) => /^A\./.test(l));
    const questionText = lines.slice(1, optStart).join(' ').trim();
    const options = [];
    let lastOptIdx = optStart;
    for (let j = optStart; j < lines.length; j++) {
      const m = lines[j].match(/^([A-D])\.(.*)$/);
      if (m) {
        options.push({
          id: `p01-q${qNum}-${m[1].toLowerCase()}`,
          text: m[2].trim(),
          textVi: '',
        });
        lastOptIdx = j;
      } else {
        break;
      }
    }
    const rationale = lines.slice(lastOptIdx + 1).join(' ').trim();
    return {
      id: `p01-m1-q${qNum}`,
      text: questionText,
      textVi: '',
      multipleAnswers: false,
      options,
      correctOptionId: '',
      explanationEn: rationale,
      explanationVi: '',
    };
  });

  const existing = fs.existsSync(quizzesPath)
    ? JSON.parse(fs.readFileSync(quizzesPath, 'utf8'))
    : null;

  const incoming = {
    quizId: 'p01-module-1-quiz',
    source: 'partner',
    title: les.title,
    academyUrl: les.url,
    passingPercentage: 80,
    durationMinutes: 5,
    questions,
  };

  const out = {
    courseSlug: courseJson.slug,
    academyCourseUrl: courseJson.url,
    fetchedAt: new Date().toISOString(),
    lessons: {
      [fullSlug]: mergeExistingQuiz(existing?.lessons?.[fullSlug], incoming),
    },
    courseQuiz: existing?.courseQuiz || null,
  };

  fs.writeFileSync(quizzesPath, JSON.stringify(out, null, 2) + '\n', 'utf8');
  return { count: questions.length };
}

async function main() {
  console.log('[fetch-quizzes] Discovering asset bundle from academy.claude.com...');
  const html = await fetchText(`${ACADEMY_ORIGIN}/courses/claude-101`);
  const indexMatch = html.match(/src="(\/assets\/v1\/index-[^"]+\.js)"/);
  if (!indexMatch) {
    throw new Error('Could not locate index bundle script tag on academy.claude.com');
  }
  const indexUrl = `${ACADEMY_ORIGIN}${indexMatch[1]}`;
  const indexJs = await fetchText(indexUrl);

  const coursePagesMatch = indexJs.match(/\.\/(coursePages-[^"']+\.js)/);
  if (!coursePagesMatch) {
    throw new Error('Could not locate coursePages chunk in index bundle');
  }
  const coursePagesUrl = `${ACADEMY_ORIGIN}/assets/v1/${coursePagesMatch[1]}`;
  const coursePagesJs = await fetchText(coursePagesUrl);

  const re =
    /"\.\.\/\.\.\/\.\.\/academy-content\/courses\/([^/]+)\/lessons\/([^"]+\.mdx)":\(\)=>e\(\(\)=>import\("([^"]+)"\)\.then\(e=>e\.([^)]+)\)/g;

  const byCourse = new Map();
  const seen = new Set();
  for (const m of coursePagesJs.matchAll(re)) {
    const [, courseSlug, lessonPath, chunkFile, exportName] = m;
    const dedupeKey = `${courseSlug}/${lessonPath}`;
    if (seen.has(dedupeKey)) continue;
    seen.add(dedupeKey);
    if (!/quiz|certificate|assessment/i.test(lessonPath)) continue;
    if (!byCourse.has(courseSlug)) byCourse.set(courseSlug, []);
    const lessonRouteSlug = lessonPath
      .replace(/^\d+-/, '')
      .replace(/\/index\.mdx$/, '')
      .replace(/\.mdx$/, '');
    byCourse.get(courseSlug).push({
      courseSlug,
      lessonPath,
      lessonRouteSlug,
      chunkFile: chunkFile.replace(/^\.\//, ''),
      exportName,
    });
  }

  const chunkCache = new Map();
  let totalCourses = 0;
  let totalQuizzes = 0;
  let totalQuestions = 0;

  for (const [academySlug, items] of byCourse.entries()) {
    const localRel = ACADEMY_TO_LOCAL_COURSE[academySlug];
    if (!localRel) {
      throw new Error(`Missing local folder mapping for academy slug: ${academySlug}`);
    }
    const courseDir = path.join(COURSES_ROOT, localRel);
    const courseJsonPath = path.join(courseDir, 'course.json');
    const quizzesPath = path.join(courseDir, 'quizzes.json');
    const courseJson = JSON.parse(fs.readFileSync(courseJsonPath, 'utf8'));

    const fetchedQuizzes = [];
    for (const item of items) {
      let chunkJs = chunkCache.get(item.chunkFile);
      if (!chunkJs) {
        chunkJs = await fetchText(`${ACADEMY_ORIGIN}/assets/v1/${item.chunkFile}`);
        chunkCache.set(item.chunkFile, chunkJs);
      }
      const fm = extractQuizFrontmatter(chunkJs, item.exportName);
      const qData = fm?.typed?.quiz;
      if (!qData || !Array.isArray(qData.questions) || qData.questions.length === 0) {
        throw new Error(`No quiz questions in frontmatter for ${academySlug}/${item.lessonPath}`);
      }
      fetchedQuizzes.push({
        quizId: qData.id,
        source: 'academy',
        title: fm?.shared?.title || 'Course quiz',
        academyUrl: `${ACADEMY_ORIGIN}/courses/${academySlug}/${item.lessonRouteSlug}`,
        passingPercentage: qData.passingPercentage ?? 80,
        durationMinutes: fm?.shared?.durationMinutes ?? undefined,
        questions: qData.questions.map((q) => ({
          id: q.id,
          text: q.text,
          multipleAnswers: Boolean(q.multipleAnswers),
          options: (q.options || []).map((o) => ({ id: o.id, text: o.text })),
        })),
      });
    }

    const pairs = matchQuizzesToLocalLessons(courseJson, fetchedQuizzes);
    const existingQuizzes = fs.existsSync(quizzesPath)
      ? JSON.parse(fs.readFileSync(quizzesPath, 'utf8'))
      : null;

    const lessonsMap = {};
    let courseJsonDirty = false;
    for (const { candidate, quiz } of pairs) {
      if (!candidate.les.is_quiz) {
        candidate.les.is_quiz = true;
        courseJsonDirty = true;
      }
      if (candidate.les.academy_url !== quiz.academyUrl) {
        candidate.les.academy_url = quiz.academyUrl;
        courseJsonDirty = true;
      }
      lessonsMap[candidate.fullSlug] = mergeExistingQuiz(
        existingQuizzes?.lessons?.[candidate.fullSlug],
        quiz
      );
      totalQuizzes++;
      totalQuestions += quiz.questions.length;
    }

    if (courseJsonDirty) {
      fs.writeFileSync(courseJsonPath, JSON.stringify(courseJson, null, 2) + '\n', 'utf8');
    }

    const out = {
      courseSlug: academySlug,
      academyCourseUrl: `${ACADEMY_ORIGIN}/courses/${academySlug}`,
      fetchedAt: new Date().toISOString(),
      lessons: lessonsMap,
      courseQuiz: existingQuizzes?.courseQuiz || null,
    };
    fs.writeFileSync(quizzesPath, JSON.stringify(out, null, 2) + '\n', 'utf8');
    totalCourses++;
  }

  const p01Stats = parsePartnerP01Quiz();

  console.log(
    `[fetch-quizzes] Done: ${totalCourses} academy courses, ${totalQuizzes} official quizzes, ${totalQuestions} official questions; plus P01 (${p01Stats.count} partner questions).`
  );
}

main().catch((err) => {
  console.error('[fetch-quizzes] ERROR:', err);
  process.exit(1);
});
