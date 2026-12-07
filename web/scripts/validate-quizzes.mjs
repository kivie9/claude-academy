import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const WEB_DIR = path.resolve(__dirname, '..');
const COURSES_ROOT = path.resolve(WEB_DIR, '..', 'courses');

function parseArgs(argv) {
  let courseFilter = null;
  for (let i = 0; i < argv.length; i++) {
    if (argv[i] === '--course' && i + 1 < argv.length) {
      courseFilter = argv[++i].replace(/\\/g, '/').replace(/^\/+|\/+$/g, '');
    }
  }
  return { courseFilter };
}

function getAllCourseDirs() {
  const catalogPath = path.join(COURSES_ROOT, 'catalog.json');
  const catalog = JSON.parse(fs.readFileSync(catalogPath, 'utf8'));
  const dirs = [];
  for (const entry of catalog.entries || []) {
    if (entry.type === 'course') {
      dirs.push(entry.folder);
    } else if (entry.type === 'learning_path') {
      for (const sub of entry.courses || []) {
        dirs.push(`${entry.folder}/${sub.folder_name}`);
      }
    }
  }
  return dirs;
}

function buildLessonSlugSet(courseJson) {
  const slugs = new Set();
  for (const sec of courseJson.sections || []) {
    const sPad = String(sec.index).padStart(2, '0');
    for (const les of sec.lessons || []) {
      const lPad = String(les.index).padStart(2, '0');
      slugs.add(`${sPad}-${lPad}-${les.slug || 'lesson'}`);
    }
  }
  return slugs;
}

function validateQuizObj(quiz, label, errors) {
  if (!quiz || typeof quiz !== 'object') {
    errors.push(`${label}: quiz is not an object`);
    return 0;
  }
  if (!quiz.quizId || typeof quiz.quizId !== 'string') {
    errors.push(`${label}: missing quizId`);
  }
  if (!['academy', 'partner', 'generated_review'].includes(quiz.source)) {
    errors.push(`${label}: invalid source "${quiz.source}"`);
  }
  if (!quiz.title || !String(quiz.title).trim()) {
    errors.push(`${label}: missing title`);
  }
  if (!quiz.titleVi || !String(quiz.titleVi).trim()) {
    errors.push(`${label}: missing titleVi`);
  }
  if (
    !Number.isInteger(quiz.passingPercentage) ||
    quiz.passingPercentage < 1 ||
    quiz.passingPercentage > 100
  ) {
    errors.push(`${label}: passingPercentage must be integer 1..100 (got ${quiz.passingPercentage})`);
  }
  if (!Array.isArray(quiz.questions) || quiz.questions.length === 0) {
    errors.push(`${label}: questions must be a non-empty array`);
    return 0;
  }

  const qIds = new Set();
  quiz.questions.forEach((q, idx) => {
    const qLabel = `${label} Q${idx + 1} (${q?.id || 'no-id'})`;
    if (!q?.id || typeof q.id !== 'string') {
      errors.push(`${qLabel}: missing question id`);
    } else if (qIds.has(q.id)) {
      errors.push(`${qLabel}: duplicate question id`);
    } else {
      qIds.add(q.id);
    }

    if (!q?.text || !String(q.text).trim()) errors.push(`${qLabel}: missing text`);
    if (!q?.textVi || !String(q.textVi).trim()) errors.push(`${qLabel}: missing textVi`);
    if (!q?.explanationEn || !String(q.explanationEn).trim()) {
      errors.push(`${qLabel}: missing explanationEn`);
    }
    if (!q?.explanationVi || !String(q.explanationVi).trim()) {
      errors.push(`${qLabel}: missing explanationVi`);
    }

    if (!Array.isArray(q?.options) || q.options.length < 2) {
      errors.push(`${qLabel}: must have at least 2 options`);
      return;
    }

    const optIds = new Set();
    q.options.forEach((opt, oIdx) => {
      const oLabel = `${qLabel} opt[${oIdx}]`;
      if (!opt?.id || typeof opt.id !== 'string') {
        errors.push(`${oLabel}: missing option id`);
      } else if (optIds.has(opt.id)) {
        errors.push(`${oLabel}: duplicate option id "${opt.id}"`);
      } else {
        optIds.add(opt.id);
      }
      if (!opt?.text || !String(opt.text).trim()) errors.push(`${oLabel}: missing option text`);
      if (!opt?.textVi || !String(opt.textVi).trim()) errors.push(`${oLabel}: missing option textVi`);
    });

    if (!q.correctOptionId || !optIds.has(q.correctOptionId)) {
      errors.push(`${qLabel}: invalid or missing correctOptionId "${q.correctOptionId}"`);
    }
  });

  return quiz.questions.length;
}

function main() {
  const { courseFilter } = parseArgs(process.argv.slice(2));
  const dirs = courseFilter ? [courseFilter] : getAllCourseDirs();

  let validatedCourses = 0;
  let totalQuizzes = 0;
  let totalQuestions = 0;
  const allErrors = [];

  for (const relDir of dirs) {
    const courseDir = path.join(COURSES_ROOT, ...relDir.split('/'));
    const quizzesPath = path.join(courseDir, 'quizzes.json');
    const coursePath = path.join(courseDir, 'course.json');

    if (!fs.existsSync(quizzesPath)) {
      if (courseFilter) {
        allErrors.push(`${relDir}: missing quizzes.json`);
      }
      continue;
    }

    validatedCourses++;
    let quizzesJson;
    try {
      const raw = fs.readFileSync(quizzesPath, 'utf8');
      quizzesJson = JSON.parse(raw);
    } catch (err) {
      allErrors.push(`${relDir}: invalid JSON in quizzes.json (${err.message})`);
      continue;
    }

    if (!fs.existsSync(coursePath)) {
      allErrors.push(`${relDir}: missing course.json`);
      continue;
    }
    const courseJson = JSON.parse(fs.readFileSync(coursePath, 'utf8'));
    const validLessonSlugs = buildLessonSlugSet(courseJson);

    let courseQuizCount = 0;
    let courseQuestionCount = 0;
    const courseErrors = [];

    for (const [lessonSlug, quizObj] of Object.entries(quizzesJson.lessons || {})) {
      if (!validLessonSlugs.has(lessonSlug)) {
        courseErrors.push(`${relDir}: lesson key "${lessonSlug}" not found in course.json`);
      }
      courseQuizCount++;
      courseQuestionCount += validateQuizObj(quizObj, `${relDir}/${lessonSlug}`, courseErrors);
    }

    if (quizzesJson.courseQuiz) {
      courseQuizCount++;
      courseQuestionCount += validateQuizObj(
        quizzesJson.courseQuiz,
        `${relDir}/courseQuiz`,
        courseErrors
      );
    }

    if (courseQuizCount === 0) {
      courseErrors.push(`${relDir}: quizzes.json has 0 quizzes (no lessons and no courseQuiz)`);
    }

    totalQuizzes += courseQuizCount;
    totalQuestions += courseQuestionCount;
    allErrors.push(...courseErrors);

    const status = courseErrors.length === 0 ? 'OK' : `FAIL (${courseErrors.length} errors)`;
    console.log(
      `[validate-quizzes] ${relDir}: ${courseQuizCount} quiz(es), ${courseQuestionCount} questions -> ${status}`
    );
  }

  console.log(
    `[validate-quizzes] Summary: ${validatedCourses} courses, ${totalQuizzes} quizzes, ${totalQuestions} questions, ${allErrors.length} errors.`
  );

  if (allErrors.length > 0) {
    console.error('\nErrors:');
    for (const e of allErrors.slice(0, 60)) {
      console.error(`  - ${e}`);
    }
    if (allErrors.length > 60) {
      console.error(`  ... and ${allErrors.length - 60} more errors`);
    }
    process.exit(1);
  }
}

main();
