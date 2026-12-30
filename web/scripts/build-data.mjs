import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { BREAKING_CHANGES, ROADMAPS } from './lib/catalog-config.mjs';
import { normalizeCourseCheatSheet } from './lib/cheatsheet-normalizer.mjs';
import {
  buildTranscript,
  cleanMarkdownForReader,
  extractHeadings,
  extractYoutubeId,
  isLessonPreTranslated,
  spliceAcademyImages,
  splitMarkdownBlocks,
  stripMarkdownForExcerpt,
} from './lib/markdown-utils.mjs';
import { buildTaxonomyLookup, buildTaxonomyOutput } from './lib/taxonomy-normalizer.mjs';
import { buildRouteMaps, rewriteContentUrls } from './lib/url-rewriter.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const WEB_DIR = path.resolve(__dirname, '..');
const COURSES_ROOT = path.resolve(WEB_DIR, '..', 'courses');
const OUT_DATA_DIR = path.join(WEB_DIR, 'public', 'data');
const OUT_COURSES_DIR = path.join(OUT_DATA_DIR, 'courses');

function flattenCourseSpecs(masterCatalog) {
  const specs = [];
  for (const entry of masterCatalog.entries) {
    if (entry.type === 'course') {
      specs.push({
        courseId: entry.folder,
        code: entry.course.code,
        courseDir: path.join(COURSES_ROOT, entry.folder),
        isNewOnAcademy: entry.course.source_platform === 'academy.claude.com',
        pathTitle: null,
      });
    } else if (entry.type === 'learning_path') {
      for (const sub of entry.courses) {
        specs.push({
          courseId: `${entry.code}-${sub.folder_name}`,
          code: `${entry.code}.${sub.code}`,
          courseDir: path.join(COURSES_ROOT, entry.folder, sub.folder_name),
          isNewOnAcademy: false,
          pathTitle: entry.title,
        });
      }
    }
  }
  return specs;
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
  const { courseCertsBySlug, courseRolesBySlug } = buildTaxonomyLookup(rawTaxonomy);

  fs.rmSync(OUT_DATA_DIR, { recursive: true, force: true });
  fs.mkdirSync(OUT_COURSES_DIR, { recursive: true });

  const flatCourseSpecs = flattenCourseSpecs(masterCatalog);

  // Pass 1: Load all raw courses and build route resolution maps
  const loadedCourses = [];
  for (const spec of flatCourseSpecs) {
    const cJsonPath = path.join(spec.courseDir, 'course.json');
    if (!fs.existsSync(cJsonPath)) {
      throw new Error(`Missing course.json: ${cJsonPath}`);
    }
    const rawCourse = JSON.parse(fs.readFileSync(cJsonPath, 'utf8'));
    const trPath = path.join(spec.courseDir, 'translations.vi.json');
    const tr = fs.existsSync(trPath) ? JSON.parse(fs.readFileSync(trPath, 'utf8')) : null;
    loadedCourses.push({ spec, rawCourse, tr });
  }

  const urlMaps = buildRouteMaps(loadedCourses);

  const catalogCourses = [];
  const searchIndex = [];
  const updatesIndex = [];
  const cheatSheetsIndex = [];
  let totalLessons = 0;
  let totalTranscripts = 0;
  let totalUpdates = 0;
  let totalPreTranslatedLessons = 0;
  let totalQuizzes = 0;
  let totalQuizQuestions = 0;
  let totalCheatSheetTerms = 0;

  // Pass 2: Normalize courses, rewrite links, apply VI translations, and splice academy images
  for (const { spec, rawCourse, tr } of loadedCourses) {
    const trCourse = tr?.course || {};
    const trSections = tr?.sections || {};
    const trLessons = tr?.lessons || {};
    const quizzesPath = path.join(spec.courseDir, 'quizzes.json');
    const quizzesFile = fs.existsSync(quizzesPath)
      ? JSON.parse(fs.readFileSync(quizzesPath, 'utf8'))
      : null;

    const courseTitleVi = (trCourse.titleVi || rawCourse.title_vi || '').trim();
    const isPartner = Boolean(
      rawCourse.access_tier === 'partner' ||
        rawCourse.source_platform === 'anthropic-partners.skilljar.com'
    );
    const normalizedSections = [];
    const courseSearchItems = [];
    let courseTranscriptCount = 0;
    let courseUpdatesCount = 0;
    let coursePreTranslatedCount = 0;
    let courseQuizCount = 0;
    let courseQuizQuestions = 0;
    let finalQuizLessonSlug = null;

    for (const sec of rawCourse.sections || []) {
      const trSec = trSections[String(sec.index)] || {};
      const secTitleVi = (trSec.titleVi || sec.title_vi || '').trim();
      const secSummaryVi = (trSec.summaryVi || sec.summary_vi || '').trim();
      const normalizedLessons = [];

      for (const les of sec.lessons || []) {
        totalLessons++;
        const sPad = String(sec.index).padStart(2, '0');
        const lPad = String(les.index).padStart(2, '0');
        const lessonSlug = `${sPad}-${lPad}-${les.slug || 'lesson'}`;
        const trLes = trLessons[lessonSlug] || null;
        const rawQuiz = quizzesFile?.lessons?.[lessonSlug] || null;
        const hasQuizData = Boolean(
          rawQuiz && Array.isArray(rawQuiz.questions) && rawQuiz.questions.length > 0
        );

        const youtubeId = extractYoutubeId(les.video_url, les.markdown_en);
        const cleanedMd = hasQuizData
          ? ''
          : cleanMarkdownForReader(les.markdown_en || '', Boolean(youtubeId));
        const blocks = hasQuizData ? [] : splitMarkdownBlocks(cleanedMd);

        if (hasQuizData) {
          finalQuizLessonSlug = lessonSlug;
          courseQuizCount++;
          courseQuizQuestions += rawQuiz.questions.length;
          totalQuizzes++;
          totalQuizQuestions += rawQuiz.questions.length;
        }

        for (const blk of blocks) {
          blk.en = rewriteContentUrls(blk.en, urlMaps);
          if (blk.type === 'heading' || blk.type === 'prose') {
            const fromTr = trLes?.blocks?.[blk.id];
            if (typeof fromTr === 'string' && fromTr.trim()) {
              blk.vi = rewriteContentUrls(fromTr.trim(), urlMaps);
            }
          }
        }

        const finalBlocks = hasQuizData ? [] : spliceAcademyImages(blocks, les.academy_images);
        const transcript = buildTranscript(les);
        if (trLes?.transcript) {
          for (const trItem of transcript) {
            const fromTr = trLes.transcript[trItem.id];
            if (typeof fromTr === 'string' && fromTr.trim()) {
              trItem.vi = fromTr.trim();
            }
          }
        }

        if (transcript.length > 0) {
          courseTranscriptCount++;
          totalTranscripts++;
        }

        const academyUpdates = (Array.isArray(les.academy_updates) ? les.academy_updates : []).map((u) =>
          rewriteContentUrls(u, urlMaps)
        );
        const academyUpdatesVi = (
          Array.isArray(trLes?.academyUpdatesVi) ? trLes.academyUpdatesVi : []
        ).map((u) => rewriteContentUrls(u, urlMaps));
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
          titleVi: (trLes?.titleVi || rawQuiz?.titleVi || les.title_vi || '').trim(),
          url: (hasQuizData ? rawQuiz.academyUrl : '') || les.academy_url || les.url || '',
          skilljarUrl: les.url || '',
          isQuiz: Boolean(les.is_quiz || hasQuizData),
          youtubeId,
          videoLabels: Array.isArray(les.video_labels) ? les.video_labels : [],
          attachments: Array.isArray(les.attachments) ? les.attachments : [],
          academyUpdates,
          academyUpdatesVi,
          blocks: finalBlocks,
          transcript,
          ...(les.thumbnail ? { thumbnail: les.thumbnail } : {}),
          ...(les.duration_minutes ? { durationMinutes: les.duration_minutes } : {}),
          ...(les.lesson_type ? { lessonType: les.lesson_type } : {}),
          ...(hasQuizData
            ? {
                quiz: {
                  quizId: rawQuiz.quizId,
                  source: rawQuiz.source,
                  title: rawQuiz.title || les.title,
                  titleVi: rawQuiz.titleVi || '',
                  academyUrl: rawQuiz.academyUrl || les.academy_url || les.url || '',
                  passingPercentage: rawQuiz.passingPercentage ?? 80,
                  durationMinutes: rawQuiz.durationMinutes,
                  questions: rawQuiz.questions,
                },
              }
            : {}),
        };

        if (isLessonPreTranslated(normalizedLesson)) {
          coursePreTranslatedCount++;
          totalPreTranslatedLessons++;
        }

        normalizedLessons.push(normalizedLesson);
        courseSearchItems.push({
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
          excerpt: hasQuizData
            ? `Quiz · ${rawQuiz.questions.length} câu hỏi (Đạt từ ${rawQuiz.passingPercentage ?? 80}%)`
            : stripMarkdownForExcerpt(cleanedMd).slice(0, 220),
          hasVideo: Boolean(youtubeId || normalizedLesson.videoLabels.length),
          hasTranscript: transcript.length > 0,
          hasUpdates: academyUpdates.length > 0,
          isQuiz: normalizedLesson.isQuiz,
          isPartner,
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
    }

    const lessonBySlug = new Map();
    const lessonKeywordsMap = new Map();
    for (const sec of normalizedSections) {
      for (const les of sec.lessons) {
        lessonBySlug.set(les.slug, {
          title: les.title,
          titleVi: les.titleVi,
          sectionIndex: sec.index,
          lessonIndex: les.index,
        });
      }
    }

    const {
      cheatSheet: normalizedCheatSheet,
      cheatSheetTerms,
      totalItems: csTotalItems,
    } = normalizeCourseCheatSheet(
      path.join(spec.courseDir, 'cheatsheet.json'),
      spec.courseId,
      lessonBySlug,
      lessonKeywordsMap
    );
    totalCheatSheetTerms += csTotalItems;

    for (const sItem of courseSearchItems) {
      const kws = Array.from(lessonKeywordsMap.get(sItem.lessonSlug) || []);
      searchIndex.push({
        ...sItem,
        ...(kws.length > 0 ? { keywords: kws } : {}),
      });
    }

    const sectionByIndex = new Map(normalizedSections.map((s) => [s.index, s]));
    const insideCourse = Array.isArray(rawCourse.inside_course)
      ? rawCourse.inside_course.map((mod) => {
          const matchedSec = mod.section_index != null ? sectionByIndex.get(mod.section_index) : null;
          return {
            title: mod.title || '',
            titleVi: matchedSec?.titleVi || '',
            sectionIndex: mod.section_index ?? null,
            lessonCountLabel: mod.lesson_count_label || '',
            description: mod.description || '',
            descriptionVi: matchedSec?.summaryVi || '',
            images: Array.isArray(mod.images) ? mod.images : [],
          };
        })
      : [];

    const rawCourseQuiz = quizzesFile?.courseQuiz || null;
    const hasCourseQuiz = Boolean(
      rawCourseQuiz && Array.isArray(rawCourseQuiz.questions) && rawCourseQuiz.questions.length > 0
    );
    if (hasCourseQuiz) {
      courseQuizCount++;
      courseQuizQuestions += rawCourseQuiz.questions.length;
      totalQuizzes++;
      totalQuizQuestions += rawCourseQuiz.questions.length;
    }

    const normalizedCourse = {
      id: spec.courseId,
      code: spec.code,
      slug: rawCourse.slug,
      title: rawCourse.title,
      titleVi: courseTitleVi,
      category: rawCourse.category,
      pathTitle: spec.pathTitle,
      isNewOnAcademy: spec.isNewOnAcademy,
      sourcePlatform:
        rawCourse.source_platform ||
        (isPartner ? 'anthropic-partners.skilljar.com' : 'academy.claude.com'),
      isPartner,
      certifications: courseCertsBySlug.get(rawCourse.slug) || [],
      roles: courseRolesBySlug.get(rawCourse.slug) || [],
      url: rawCourse.academy_url || rawCourse.url,
      thumbnail: rawCourse.thumbnail || null,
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
      quizCount: courseQuizCount,
      totalQuizQuestions: courseQuizQuestions,
      finalQuizLessonSlug,
      hasCourseQuiz,
      courseQuiz: hasCourseQuiz ? rawCourseQuiz : null,
      firstLessonSlug: normalizedSections[0]?.lessons[0]?.slug || '',
      insideCourse,
      sections: normalizedSections,
      cheatSheet: normalizedCheatSheet,
      ...(Array.isArray(rawCourse.outcomes) && rawCourse.outcomes.length > 0
        ? {
            outcomes: rawCourse.outcomes.map((o, idx) => {
              const trO = Array.isArray(trCourse.outcomesVi) ? trCourse.outcomesVi[idx] : null;
              return {
                number: o.number || String(idx + 1).padStart(2, '0'),
                title: o.title || '',
                titleVi: trO?.titleVi || o.title_vi || o.title || '',
                description: o.description || '',
                descriptionVi: trO?.descriptionVi || o.description_vi || o.description || '',
                lessonRange: o.lesson_range || '',
                lessonRangeVi: trO?.lessonRangeVi || o.lesson_range_vi || o.lesson_range || '',
                startLessonSlug: o.start_lesson_slug || '',
                startLabel: o.start_label || '',
                startLabelVi: trO?.startLabelVi || o.start_label_vi || o.start_label || '',
              };
            }),
          }
        : {}),
      ...(rawCourse.who_this_is_for_short
        ? {
            whoThisIsForShort: rawCourse.who_this_is_for_short,
            whoThisIsForShortVi:
              trCourse.whoThisIsForShortVi ||
              rawCourse.who_this_is_for_short_vi ||
              rawCourse.who_this_is_for_short,
          }
        : {}),
      ...(rawCourse.before_you_start_short
        ? {
            beforeYouStartShort: rawCourse.before_you_start_short,
            beforeYouStartShortVi:
              trCourse.beforeYouStartShortVi ||
              rawCourse.before_you_start_short_vi ||
              rawCourse.before_you_start_short,
          }
        : {}),
    };

    fs.writeFileSync(
      path.join(OUT_COURSES_DIR, `${spec.courseId}.json`),
      JSON.stringify(normalizedCourse),
      'utf8'
    );

    const {
      sections: _omit,
      insideCourse: _omitInside,
      courseQuiz: _omitCourseQuiz,
      cheatSheet: _omitCs,
      outcomes: _omitOutcomes,
      whoThisIsForShort: _omitWho,
      whoThisIsForShortVi: _omitWhoVi,
      beforeYouStartShort: _omitBefore,
      beforeYouStartShortVi: _omitBeforeVi,
      ...courseSummary
    } = normalizedCourse;
    courseSummary.sectionTitles = normalizedSections.map((s) => ({
      index: s.index,
      title: s.title,
      titleVi: s.titleVi,
      lessonCount: s.lessonCount,
    }));
    courseSummary.cheatSheetHighlights = normalizedCheatSheet?.highlights || [];
    courseSummary.cheatSheetTerms = cheatSheetTerms;
    courseSummary.cheatSheetCount = normalizedCheatSheet?.totalItems || 0;
    catalogCourses.push(courseSummary);

    if (normalizedCheatSheet) {
      cheatSheetsIndex.push({
        courseId: spec.courseId,
        code: spec.code,
        title: rawCourse.title,
        titleVi: courseTitleVi,
        category: rawCourse.category,
        isPartner,
        isNewOnAcademy: spec.isNewOnAcademy,
        certifications: normalizedCourse.certifications,
        roles: normalizedCourse.roles,
        totalLessons: normalizedCourse.totalLessons,
        cheatSheet: normalizedCheatSheet,
      });
    }
  }

  const { certifications, roles, roleGuides } = buildTaxonomyOutput(rawTaxonomy, catalogCourses);
  const outCatalog = {
    generatedAt: new Date().toISOString(),
    totalCourses: catalogCourses.length,
    totalLessons,
    totalTranscripts,
    totalUpdates,
    totalPreTranslatedLessons,
    totalQuizzes,
    totalQuizQuestions,
    totalCheatSheetTerms,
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
  fs.writeFileSync(path.join(OUT_DATA_DIR, 'cheatsheets-index.json'), JSON.stringify(cheatSheetsIndex), 'utf8');

  console.log(
    `[build-data] Compiled ${catalogCourses.length} courses, ${totalLessons} lessons (${totalPreTranslatedLessons} pre-translated VI), ${totalTranscripts} transcript-enabled lessons, ${totalUpdates} SDK/model update callouts, ${totalQuizzes} quizzes (${totalQuizQuestions} questions), ${cheatSheetsIndex.length} cheat sheets (${totalCheatSheetTerms} terms).`
  );
}

main();
