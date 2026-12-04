import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const WEB_DIR = path.resolve(__dirname, '..');
const REPO_ROOT = path.resolve(WEB_DIR, '..');
const COURSES_ROOT = path.join(REPO_ROOT, 'courses');
const BUILT_COURSES_DIR = path.join(WEB_DIR, 'public', 'data', 'courses');

function isStandaloneImageBlock(md) {
  return /^!\[[^\]]*\]\([^\)]+\)$/.test((md || '').trim());
}

function isTranslatableBlock(blk) {
  return (blk.type === 'prose' || blk.type === 'heading') && !isStandaloneImageBlock(blk.en);
}

function getCoursePaths(courseId) {
  const builtPath = path.join(BUILT_COURSES_DIR, `${courseId}.json`);
  const courseDir = path.join(COURSES_ROOT, courseId);
  const trPath = path.join(courseDir, 'translations.vi.json');
  return { builtPath, courseDir, trPath };
}

function loadBuiltCourse(courseId) {
  const { builtPath } = getCoursePaths(courseId);
  if (!fs.existsSync(builtPath)) {
    throw new Error(`Missing built course JSON: ${builtPath}. Run "pnpm --dir web run build" first.`);
  }
  return JSON.parse(fs.readFileSync(builtPath, 'utf8'));
}

function loadExistingTr(trPath) {
  if (!fs.existsSync(trPath)) {
    return { course: {}, sections: {}, lessons: {} };
  }
  const parsed = JSON.parse(fs.readFileSync(trPath, 'utf8'));
  return {
    course: parsed.course || {},
    sections: parsed.sections || {},
    lessons: parsed.lessons || {},
  };
}

function parseFlags(args) {
  const opts = { positional: [] };
  for (let i = 0; i < args.length; i++) {
    const a = args[i];
    if (a === '--out' && i + 1 < args.length) {
      opts.out = args[++i];
    } else if (a === '--lessons' && i + 1 < args.length) {
      opts.lessons = args[++i]
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);
    } else {
      opts.positional.push(a);
    }
  }
  return opts;
}

function cmdExtract(args) {
  const opts = parseFlags(args);
  const courseId = opts.positional[0];
  if (!courseId) {
    throw new Error('Usage: extract <courseId> [--lessons slug1,slug2,...] [--out file.json]');
  }

  const built = loadBuiltCourse(courseId);
  const { trPath } = getCoursePaths(courseId);
  const existing = loadExistingTr(trPath);

  const out = {};

  if (!existing.course?.titleVi || !existing.course.titleVi.trim()) {
    out.course = {
      title: built.title || '',
      tagline: built.tagline || '',
      about: built.about || [],
      learningObjectives: built.learningObjectives || [],
      prerequisites: built.prerequisites || [],
      audience: built.audience || [],
    };
  }

  const pendingSections = {};
  for (const sec of built.sections || []) {
    const key = String(sec.index);
    if (!existing.sections?.[key]?.titleVi || !existing.sections[key].titleVi.trim()) {
      pendingSections[key] = {
        title: sec.title || '',
        summary: sec.summary || '',
      };
    }
  }
  if (Object.keys(pendingSections).length > 0) {
    out.sections = pendingSections;
  }

  const lessonFilter = opts.lessons ? new Set(opts.lessons) : null;
  const pendingLessons = {};

  for (const sec of built.sections || []) {
    for (const les of sec.lessons || []) {
      if (lessonFilter && !lessonFilter.has(les.slug)) continue;

      const exLes = existing.lessons?.[les.slug] || {};
      const needTitle = !exLes.titleVi || !exLes.titleVi.trim();

      const pendingUpdates = [];
      const exUpdates = Array.isArray(exLes.academyUpdatesVi) ? exLes.academyUpdatesVi : [];
      (les.academyUpdates || []).forEach((upd, idx) => {
        if (!exUpdates[idx] || !String(exUpdates[idx]).trim()) {
          pendingUpdates.push({ index: idx, en: upd });
        }
      });

      const pendingBlocks = {};
      for (const blk of les.blocks || []) {
        if (!isTranslatableBlock(blk)) continue;
        const exVal = exLes.blocks?.[blk.id];
        if (!exVal || !String(exVal).trim()) {
          pendingBlocks[blk.id] = blk.en;
        }
      }

      const pendingTranscript = {};
      for (const tr of les.transcript || []) {
        const exVal = exLes.transcript?.[tr.id];
        if (!exVal || !String(exVal).trim()) {
          pendingTranscript[tr.id] = tr.en;
        }
      }

      if (
        needTitle ||
        pendingUpdates.length > 0 ||
        Object.keys(pendingBlocks).length > 0 ||
        Object.keys(pendingTranscript).length > 0
      ) {
        const entry = {};
        if (needTitle) entry.title = les.title || '';
        if (pendingUpdates.length > 0) entry.academyUpdates = pendingUpdates;
        if (Object.keys(pendingBlocks).length > 0) entry.blocks = pendingBlocks;
        if (Object.keys(pendingTranscript).length > 0) entry.transcript = pendingTranscript;
        pendingLessons[les.slug] = entry;
      }
    }
  }

  out.lessons = pendingLessons;
  const jsonText = JSON.stringify(out, null, 2) + '\n';

  if (opts.out) {
    const outPath = path.resolve(opts.out);
    fs.mkdirSync(path.dirname(outPath), { recursive: true });
    fs.writeFileSync(outPath, jsonText, 'utf8');
    const blockCount = Object.values(pendingLessons).reduce(
      (sum, l) => sum + Object.keys(l.blocks || {}).length,
      0
    );
    console.log(
      `[extract] Wrote ${Object.keys(pendingLessons).length} lessons (${blockCount} blocks) to ${outPath}`
    );
  } else {
    process.stdout.write(jsonText);
  }
}

function cmdMerge(args) {
  const [courseId, patchPath] = args;
  if (!courseId || !patchPath) {
    throw new Error('Usage: merge <courseId> <patchJsonPath>');
  }

  const { trPath } = getCoursePaths(courseId);
  const existing = loadExistingTr(trPath);
  const patch = JSON.parse(fs.readFileSync(path.resolve(patchPath), 'utf8'));

  if (patch.course && typeof patch.course === 'object') {
    existing.course = { ...existing.course, ...patch.course };
  }

  if (patch.sections && typeof patch.sections === 'object') {
    for (const [secKey, secVal] of Object.entries(patch.sections)) {
      existing.sections[secKey] = {
        ...(existing.sections[secKey] || {}),
        ...secVal,
      };
    }
  }

  if (patch.lessons && typeof patch.lessons === 'object') {
    for (const [slug, lesVal] of Object.entries(patch.lessons)) {
      const prev = existing.lessons[slug] || {
        titleVi: '',
        academyUpdatesVi: [],
        blocks: {},
        transcript: {},
      };
      const mergedLesson = {
        titleVi: lesVal.titleVi !== undefined ? lesVal.titleVi : prev.titleVi || '',
        academyUpdatesVi: Array.isArray(lesVal.academyUpdatesVi)
          ? lesVal.academyUpdatesVi
          : prev.academyUpdatesVi || [],
        blocks: {
          ...(prev.blocks || {}),
          ...(lesVal.blocks || {}),
        },
        transcript: {
          ...(prev.transcript || {}),
          ...(lesVal.transcript || {}),
        },
      };
      existing.lessons[slug] = mergedLesson;
    }
  }

  fs.mkdirSync(path.dirname(trPath), { recursive: true });
  fs.writeFileSync(trPath, JSON.stringify(existing, null, 2) + '\n', 'utf8');
  console.log(
    `[merge] Updated ${trPath} (${Object.keys(existing.lessons).length} lessons total)`
  );
}

function extractUrls(text) {
  const urls = [];
  const re = /\]\((https?:\/\/[^\s\)]+)\)/g;
  let m;
  while ((m = re.exec(text)) !== null) {
    urls.push(m[1]);
  }
  return urls;
}

function extractInlineCodes(text) {
  const codes = [];
  const re = /`([^`\n]+)`/g;
  let m;
  while ((m = re.exec(text)) !== null) {
    const val = m[1].trim();
    if (val.length > 1) codes.push(val);
  }
  return codes;
}

function cmdValidate(args) {
  const [courseId] = args;
  if (!courseId) {
    throw new Error('Usage: validate <courseId>');
  }

  const built = loadBuiltCourse(courseId);
  const { trPath } = getCoursePaths(courseId);
  if (!fs.existsSync(trPath)) {
    console.error(`[validate] Missing ${trPath}`);
    process.exit(1);
  }
  const tr = loadExistingTr(trPath);

  const errors = [];
  const warnings = [];

  if (!tr.course?.titleVi || !tr.course.titleVi.trim()) {
    errors.push('course.titleVi is empty');
  }
  if (built.tagline && (!tr.course?.taglineVi || !tr.course.taglineVi.trim())) {
    errors.push('course.taglineVi is empty');
  }
  if (Array.isArray(built.about) && built.about.length > 0) {
    if (!Array.isArray(tr.course?.aboutVi) || tr.course.aboutVi.length !== built.about.length) {
      errors.push(
        `course.aboutVi length (${tr.course?.aboutVi?.length ?? 0}) !== built.about length (${built.about.length})`
      );
    }
  }

  for (const sec of built.sections || []) {
    const key = String(sec.index);
    if (!tr.sections?.[key]?.titleVi || !tr.sections[key].titleVi.trim()) {
      errors.push(`section ${key} (${sec.title}) missing titleVi`);
    }
  }

  let checkedBlocks = 0;
  for (const sec of built.sections || []) {
    for (const les of sec.lessons || []) {
      const trLes = tr.lessons?.[les.slug];
      if (!trLes) {
        errors.push(`lesson ${les.slug}: missing in translations.vi.json`);
        continue;
      }
      if (!trLes.titleVi || !trLes.titleVi.trim()) {
        errors.push(`lesson ${les.slug}: missing titleVi`);
      }

      for (const blk of les.blocks || []) {
        if (!isTranslatableBlock(blk)) continue;
        checkedBlocks++;
        const vi = trLes.blocks?.[blk.id];
        if (typeof vi !== 'string' || !vi.trim()) {
          errors.push(`lesson ${les.slug} ${blk.id}: missing translation`);
          continue;
        }

        if (blk.type === 'heading') {
          const enMatch = blk.en.match(/^(#{1,6})\s+/);
          const viMatch = vi.match(/^(#{1,6})\s+/);
          if ((enMatch ? enMatch[1].length : 0) !== (viMatch ? viMatch[1].length : 0)) {
            errors.push(
              `lesson ${les.slug} ${blk.id}: heading level mismatch (EN "${blk.en.slice(0, 30)}" vs VI "${vi.slice(0, 30)}")`
            );
          }
        }

        for (const url of extractUrls(blk.en)) {
          if (!vi.includes(url)) {
            errors.push(`lesson ${les.slug} ${blk.id}: missing or altered URL ${url}`);
          }
        }

        for (const code of extractInlineCodes(blk.en)) {
          if (!vi.includes(`\`${code}\``) && !vi.includes(code)) {
            warnings.push(`lesson ${les.slug} ${blk.id}: inline code \`${code}\` not found verbatim`);
          }
        }

        const trimmedEn = blk.en.trim();
        const trimmedVi = vi.trim();
        if (
          trimmedEn.length > 60 &&
          trimmedEn === trimmedVi &&
          !/^https?:\/\//i.test(trimmedEn) &&
          !/^\[Embedded:/i.test(trimmedEn)
        ) {
          errors.push(`lesson ${les.slug} ${blk.id}: untranslated (>60 chars identical to EN)`);
        }
      }
    }
  }

  for (const w of warnings) {
    console.warn(`[validate][WARN] ${w}`);
  }
  for (const e of errors) {
    console.error(`[validate][ERR] ${e}`);
  }

  console.log(
    `[validate] ${courseId}: checked ${checkedBlocks} blocks, ${errors.length} errors, ${warnings.length} warnings.`
  );

  if (errors.length > 0) {
    process.exit(1);
  }
}

const [cmd, ...rest] = process.argv.slice(2);
try {
  if (cmd === 'extract') cmdExtract(rest);
  else if (cmd === 'merge') cmdMerge(rest);
  else if (cmd === 'validate') cmdValidate(rest);
  else {
    console.error('Usage: node web/scripts/translation-helper.mjs <extract|merge|validate> ...');
    process.exit(1);
  }
} catch (err) {
  console.error(`[translation-helper] ${err.message}`);
  process.exit(1);
}
