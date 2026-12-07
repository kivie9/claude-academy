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

function norm(s) {
  return (s || '')
    .replace(/&#x27;|&apos;/g, "'")
    .replace(/&amp;/g, 'and')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}

const SKILLJAR_URL_RE = /https?:\/\/anthropic\.skilljar\.com[^\s)"]+/g;

function rewriteStringSkilljarUrls(str, skilljarToAcademy, fallbackUrl) {
  if (typeof str !== 'string' || !str.includes('anthropic.skilljar.com')) return str;
  return str.replace(SKILLJAR_URL_RE, (rawUrl) => {
    const clean = rawUrl.replace(/\/+$/, '');
    return skilljarToAcademy.get(clean) || skilljarToAcademy.get(rawUrl) || fallbackUrl;
  });
}

function rewriteValueRecursively(val, skilljarToAcademy, fallbackUrl) {
  if (typeof val === 'string') {
    return rewriteStringSkilljarUrls(val, skilljarToAcademy, fallbackUrl);
  }
  if (Array.isArray(val)) {
    return val.map((item) => rewriteValueRecursively(item, skilljarToAcademy, fallbackUrl));
  }
  if (val && typeof val === 'object') {
    const out = {};
    for (const [k, v] of Object.entries(val)) {
      out[k] = rewriteValueRecursively(v, skilljarToAcademy, fallbackUrl);
    }
    return out;
  }
  return val;
}

async function fetchRemoteCourseMap(academySlug) {
  const url = `${ACADEMY_ORIGIN}/courses/${academySlug}`;
  const res = await fetch(url);
  if (!res.ok) {
    throw new Error(`HTTP ${res.status} fetching ${url}`);
  }
  const html = await res.text();
  const remoteMap = new Map();
  const linkRe = new RegExp(
    `<a[^>]+href="/courses/${academySlug}/([a-z0-9-]+)"[^>]*>([\\s\\S]*?)<\\/a>`,
    'gi'
  );
  let m;
  while ((m = linkRe.exec(html)) !== null) {
    const lslug = m[1];
    if (lslug === 'badge' || lslug.startsWith('course-')) continue;
    const text = m[2].replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ').trim();
    if (!remoteMap.has(lslug) || (text && !remoteMap.get(lslug))) {
      remoteMap.set(lslug, text);
    }
  }
  const bareRe = new RegExp(`/courses/${academySlug}/([a-z0-9-]+)`, 'g');
  while ((m = bareRe.exec(html)) !== null) {
    const lslug = m[1];
    if (lslug === 'badge' || lslug.startsWith('course-')) continue;
    if (!remoteMap.has(lslug)) remoteMap.set(lslug, '');
  }
  return remoteMap;
}

async function main() {
  const entries = Object.entries(ACADEMY_SLUG_TO_FOLDER);
  const remoteMaps = new Map();

  console.log(`[sync-urls] Fetching live lesson catalogs for ${entries.length} public courses...`);
  const BATCH_SIZE = 6;
  for (let i = 0; i < entries.length; i += BATCH_SIZE) {
    const batch = entries.slice(i, i + BATCH_SIZE);
    await Promise.all(
      batch.map(async ([slug]) => {
        const map = await fetchRemoteCourseMap(slug);
        remoteMaps.set(slug, map);
      })
    );
  }

  const skilljarToAcademy = new Map();
  const loadedCourses = [];
  let previouslySkilljarLessons = 0;
  let exactMatchedLessons = 0;
  let fallbackLessons = 0;

  // Pass 1: Update course.json URLs and build global skilljarToAcademy map
  for (const [academySlug, folder] of entries) {
    const courseDir = path.join(COURSES_ROOT, folder);
    const coursePath = path.join(courseDir, 'course.json');
    const course = JSON.parse(fs.readFileSync(coursePath, 'utf8'));
    const remoteMap = remoteMaps.get(academySlug);
    const courseAcademyUrl = `${ACADEMY_ORIGIN}/courses/${academySlug}`;

    if (course.url && course.url.includes('anthropic.skilljar.com')) {
      const clean = course.url.replace(/\/+$/, '');
      skilljarToAcademy.set(clean, courseAcademyUrl);
      skilljarToAcademy.set(`${clean}/`, courseAcademyUrl);
    }
    if (course.slug) {
      skilljarToAcademy.set(`https://anthropic.skilljar.com/${course.slug}`, courseAcademyUrl);
      skilljarToAcademy.set(`https://anthropic.skilljar.com/${course.slug}/`, courseAcademyUrl);
      skilljarToAcademy.set(
        `https://anthropic.skilljar.com/path/ai-fluency-for-pk-12-educators/${course.slug}`,
        courseAcademyUrl
      );
    }

    course.academy_url = courseAcademyUrl;
    course.url = courseAcademyUrl;

    for (const sec of course.sections || []) {
      for (const les of sec.lessons || []) {
        const oldUrl = les.url || '';
        const wasSkilljar = oldUrl.includes('anthropic.skilljar.com');
        if (wasSkilljar) previouslySkilljarLessons++;

        let resolvedAcademyUrl = '';
        if (les.academy_url && les.academy_url.startsWith(`${ACADEMY_ORIGIN}/`)) {
          resolvedAcademyUrl = les.academy_url;
        } else if (remoteMap.has(les.slug)) {
          resolvedAcademyUrl = `${courseAcademyUrl}/${les.slug}`;
          if (wasSkilljar) exactMatchedLessons++;
        } else {
          const nt = norm(les.title);
          let matchedSlug = null;
          for (const [rs, rt] of remoteMap.entries()) {
            if (norm(rt) === nt || norm(rs) === nt) {
              matchedSlug = rs;
              break;
            }
          }
          if (matchedSlug) {
            resolvedAcademyUrl = `${courseAcademyUrl}/${matchedSlug}`;
            if (wasSkilljar) exactMatchedLessons++;
          } else {
            resolvedAcademyUrl = courseAcademyUrl;
            if (wasSkilljar) fallbackLessons++;
          }
        }

        if (wasSkilljar) {
          skilljarToAcademy.set(oldUrl.replace(/\/+$/, ''), resolvedAcademyUrl);
        }
        les.academy_url = resolvedAcademyUrl;
        les.url = resolvedAcademyUrl;
      }
    }

    loadedCourses.push({ academySlug, folder, courseDir, coursePath, course });
  }

  // Pass 2: Rewrite embedded Skilljar links in course.json and translations.vi.json, plus quizzes.json
  let rewrittenMdLinks = 0;
  let rewrittenTrLinks = 0;
  let updatedQuizFiles = 0;

  for (const { courseDir, coursePath, course } of loadedCourses) {
    const courseAcademyUrl = course.academy_url;
    const lessonBySlug = new Map();

    for (const sec of course.sections || []) {
      const sPad = String(sec.index).padStart(2, '0');
      for (const les of sec.lessons || []) {
        const lPad = String(les.index).padStart(2, '0');
        const lessonSlug = `${sPad}-${lPad}-${les.slug || 'lesson'}`;
        lessonBySlug.set(lessonSlug, les.academy_url || courseAcademyUrl);

        if (typeof les.markdown_en === 'string' && les.markdown_en.includes('anthropic.skilljar.com')) {
          const beforeMatches = les.markdown_en.match(SKILLJAR_URL_RE) || [];
          rewrittenMdLinks += beforeMatches.length;
          les.markdown_en = rewriteStringSkilljarUrls(
            les.markdown_en,
            skilljarToAcademy,
            les.academy_url || courseAcademyUrl
          );
        }
        if (Array.isArray(les.academy_updates)) {
          les.academy_updates = les.academy_updates.map((u) => {
            if (typeof u === 'string' && u.includes('anthropic.skilljar.com')) {
              rewrittenMdLinks += (u.match(SKILLJAR_URL_RE) || []).length;
              return rewriteStringSkilljarUrls(u, skilljarToAcademy, les.academy_url || courseAcademyUrl);
            }
            return u;
          });
        }
      }
    }

    fs.writeFileSync(coursePath, JSON.stringify(course, null, 2) + '\n', 'utf8');

    // translations.vi.json
    const trPath = path.join(courseDir, 'translations.vi.json');
    if (fs.existsSync(trPath)) {
      const rawTrText = fs.readFileSync(trPath, 'utf8');
      if (rawTrText.includes('anthropic.skilljar.com')) {
        const tr = JSON.parse(rawTrText);
        rewrittenTrLinks += (rawTrText.match(SKILLJAR_URL_RE) || []).length;
        if (tr.course) tr.course = rewriteValueRecursively(tr.course, skilljarToAcademy, courseAcademyUrl);
        if (tr.sections) tr.sections = rewriteValueRecursively(tr.sections, skilljarToAcademy, courseAcademyUrl);
        if (tr.lessons) {
          for (const [lSlug, lVal] of Object.entries(tr.lessons)) {
            const fallback = lessonBySlug.get(lSlug) || courseAcademyUrl;
            tr.lessons[lSlug] = rewriteValueRecursively(lVal, skilljarToAcademy, fallback);
          }
        }
        fs.writeFileSync(trPath, JSON.stringify(tr, null, 2) + '\n', 'utf8');
      }
    }

    // quizzes.json
    const quizPath = path.join(courseDir, 'quizzes.json');
    if (fs.existsSync(quizPath)) {
      const rawQuizText = fs.readFileSync(quizPath, 'utf8');
      if (rawQuizText.includes('anthropic.skilljar.com')) {
        const quiz = JSON.parse(rawQuizText);
        if (typeof quiz.academyCourseUrl === 'string') {
          quiz.academyCourseUrl = rewriteStringSkilljarUrls(
            quiz.academyCourseUrl,
            skilljarToAcademy,
            courseAcademyUrl
          );
        }
        if (quiz.lessons) {
          for (const [lSlug, lVal] of Object.entries(quiz.lessons)) {
            const fallback = lessonBySlug.get(lSlug) || courseAcademyUrl;
            quiz.lessons[lSlug] = rewriteValueRecursively(lVal, skilljarToAcademy, fallback);
          }
        }
        if (quiz.courseQuiz) {
          quiz.courseQuiz = rewriteValueRecursively(quiz.courseQuiz, skilljarToAcademy, courseAcademyUrl);
        }
        fs.writeFileSync(quizPath, JSON.stringify(quiz, null, 2) + '\n', 'utf8');
        updatedQuizFiles++;
      }
    }
  }

  // Update courses/catalog.json (preserve source_platform!)
  const catalogPath = path.join(COURSES_ROOT, 'catalog.json');
  const catalog = JSON.parse(fs.readFileSync(catalogPath, 'utf8'));
  catalog.source = 'https://academy.claude.com/courses + https://anthropic-partners.skilljar.com/';

  const courseByFolder = new Map(loadedCourses.map((x) => [x.folder.replace(/\\/g, '/'), x.course]));
  let updatedCatalogCourses = 0;

  function updateCatalogCourseEntry(catCourse, folderKey) {
    const fullCourse = courseByFolder.get(folderKey);
    if (!fullCourse) return;
    catCourse.url = fullCourse.url;
    const secMap = new Map((fullCourse.sections || []).map((s) => [s.index, s]));
    for (const cSec of catCourse.sections || []) {
      const fullSec = secMap.get(cSec.index);
      const lesMap = new Map((fullSec?.lessons || []).map((l) => [l.index, l]));
      for (const cLes of cSec.lessons || []) {
        const fullLes = lesMap.get(cLes.index);
        if (fullLes?.url) {
          cLes.url = fullLes.url;
        } else if (cLes.url && cLes.url.includes('anthropic.skilljar.com')) {
          cLes.url = rewriteStringSkilljarUrls(cLes.url, skilljarToAcademy, fullCourse.url);
        }
      }
    }
    updatedCatalogCourses++;
  }

  for (const entry of catalog.entries || []) {
    if (entry.type === 'course' && !entry.folder.startsWith('P')) {
      updateCatalogCourseEntry(entry.course, entry.folder);
    } else if (entry.type === 'learning_path') {
      if (entry.url && entry.url.includes('anthropic.skilljar.com')) {
        entry.url = `${ACADEMY_ORIGIN}/courses/ai-fluency-for-k-12-educators`;
      }
      for (const sub of entry.courses || []) {
        const folderKey = `${entry.folder}/${sub.folder_name}`;
        updateCatalogCourseEntry(sub, folderKey);
      }
    }
  }
  if (Array.isArray(catalog.sources)) {
    catalog.sources = catalog.sources.filter((s) => s !== 'https://anthropic.skilljar.com/');
  }
  fs.writeFileSync(catalogPath, JSON.stringify(catalog, null, 2) + '\n', 'utf8');

  // Update courses/taxonomy.json
  const taxonomyPath = path.join(COURSES_ROOT, 'taxonomy.json');
  const taxonomy = JSON.parse(fs.readFileSync(taxonomyPath, 'utf8'));
  if (Array.isArray(taxonomy.sources)) {
    taxonomy.sources = taxonomy.sources.filter((s) => s !== 'https://anthropic.skilljar.com/');
  }
  fs.writeFileSync(taxonomyPath, JSON.stringify(taxonomy, null, 2) + '\n', 'utf8');

  console.log(
    `[sync-urls] Done: ${loadedCourses.length} public courses updated; ${previouslySkilljarLessons} previously Skilljar lessons (${exactMatchedLessons} exact, ${fallbackLessons} course-level fallback); ${rewrittenMdLinks} markdown links, ${rewrittenTrLinks} translation links, ${updatedQuizFiles} quiz files, ${updatedCatalogCourses} catalog entries.`
  );
}

main().catch((err) => {
  console.error('[sync-urls] Error:', err);
  process.exit(1);
});
