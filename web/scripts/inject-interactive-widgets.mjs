import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import {
  cleanMarkdownForReader,
  extractYoutubeId,
  splitMarkdownBlocks,
} from './lib/markdown-utils.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const WEB_DIR = path.resolve(__dirname, '..');
const COURSES_ROOT = path.resolve(WEB_DIR, '..', 'courses');

function replaceSpan(md, startAnchor, endAnchor, replacement, includeEndAnchor = false) {
  const sIdx = md.indexOf(startAnchor);
  if (sIdx < 0) {
    throw new Error(`Missing startAnchor: ${startAnchor.slice(0, 80)}`);
  }
  if (!endAnchor) {
    return md.slice(0, sIdx).trimEnd() + '\n\n' + replacement + '\n';
  }
  const eIdx = md.indexOf(endAnchor, sIdx + startAnchor.length);
  if (eIdx < 0) {
    throw new Error(`Missing endAnchor: ${endAnchor.slice(0, 80)} after ${startAnchor.slice(0, 50)}`);
  }
  const cutEnd = includeEndAnchor ? eIdx + endAnchor.length : eIdx;
  const before = md.slice(0, sIdx).trimEnd();
  const after = md.slice(cutEnd).trimStart();
  return [before, replacement, after].filter(Boolean).join('\n\n');
}

function remapLessonTranslations(oldMd, newMd, oldBlocksVi, markerViMap, hasYoutube) {
  const oldCleaned = cleanMarkdownForReader(oldMd || '', hasYoutube);
  const newCleaned = cleanMarkdownForReader(newMd || '', hasYoutube);
  const oldBlocks = splitMarkdownBlocks(oldCleaned);
  const newBlocks = splitMarkdownBlocks(newCleaned);

  const viQueues = new Map();
  for (const b of oldBlocks) {
    const existingVi = oldBlocksVi?.[b.id];
    if (typeof existingVi === 'string' && existingVi.trim()) {
      const key = b.en.trim();
      if (!viQueues.has(key)) viQueues.set(key, []);
      viQueues.get(key).push(existingVi.trim());
    }
  }

  const outBlocksVi = {};
  let lostCount = 0;

  for (const b of newBlocks) {
    if (b.type === 'code' || b.type === 'hr') continue;
    const key = b.en.trim();
    if (markerViMap.has(key)) {
      outBlocksVi[b.id] = markerViMap.get(key);
      continue;
    }
    const q = viQueues.get(key);
    if (q && q.length > 0) {
      outBlocksVi[b.id] = q.shift();
      continue;
    }
    lostCount++;
  }

  return { outBlocksVi, lostCount, newBlockCount: newBlocks.length };
}

function applyCourseEdits(folder, specs) {
  const coursePath = path.join(COURSES_ROOT, folder, 'course.json');
  const trPath = path.join(COURSES_ROOT, folder, 'translations.vi.json');
  const course = JSON.parse(fs.readFileSync(coursePath, 'utf8'));
  const tr = fs.existsSync(trPath) ? JSON.parse(fs.readFileSync(trPath, 'utf8')) : null;

  let updatedLessons = 0;
  let totalLost = 0;

  for (const spec of specs) {
    let targetLes = null;
    let targetSlug = null;
    for (const sec of course.sections || []) {
      const sPad = String(sec.index).padStart(2, '0');
      for (const les of sec.lessons || []) {
        const lPad = String(les.index).padStart(2, '0');
        const fullSlug = `${sPad}-${lPad}-${les.slug}`;
        if (fullSlug === spec.lessonSlug) {
          targetLes = les;
          targetSlug = fullSlug;
          break;
        }
      }
      if (targetLes) break;
    }
    if (!targetLes) {
      throw new Error(`Lesson ${spec.lessonSlug} not found in ${folder}`);
    }

    const oldMd = targetLes.markdown_en || '';
    let newMd = oldMd;
    const markerViMap = new Map();

    for (const op of spec.ops) {
      if ((op.en && newMd.includes(op.en)) || (!op.en && !newMd.includes(op.start))) {
        if (op.vi) markerViMap.set(op.en.trim(), op.vi.trim());
        continue;
      }
      newMd = replaceSpan(newMd, op.start, op.end, op.en, op.includeEnd);
      if (op.vi) {
        markerViMap.set(op.en.trim(), op.vi.trim());
      }
    }

    if (newMd === oldMd) {
      updatedLessons++;
      continue;
    }

    targetLes.markdown_en = newMd;

    if (tr?.lessons?.[targetSlug]) {
      const hasYt = Boolean(extractYoutubeId(targetLes.video_url, newMd));
      const { outBlocksVi, lostCount } = remapLessonTranslations(
        oldMd,
        newMd,
        tr.lessons[targetSlug].blocks || {},
        markerViMap,
        hasYt
      );
      tr.lessons[targetSlug].blocks = outBlocksVi;
      totalLost += lostCount;
      if (lostCount > 0) {
        console.warn(`[warn] ${folder}/${targetSlug} lost ${lostCount} block translation(s)`);
      }
    }
    updatedLessons++;
  }

  fs.writeFileSync(coursePath, JSON.stringify(course, null, 2) + '\n', 'utf8');
  if (tr) {
    fs.writeFileSync(trPath, JSON.stringify(tr, null, 2) + '\n', 'utf8');
  }
  console.log(`[inject] ${folder}: updated ${updatedLessons} lesson(s), lostBlocks=${totalLost}`);
}

// 1. Course 04: 20 native widgets across 13 lessons
applyCourseEdits('04-introduction-to-claude-cowork', [
  {
    lessonSlug: '01-01-what-is-claude-cowork',
    ops: [
      {
        start: 'Anatomy of a Cowork task',
        end: '## How Cowork works in your environment',
        en: '[Widget: CoworkTaskAnatomy | Anatomy of a Cowork task]',
        vi: '[Widget: CoworkTaskAnatomy | Cấu trúc một tác vụ Cowork]',
      },
      {
        start: 'Chat\n\n### Thinking with Claude',
        end: 'To recap: **Chat is for thinking with Claude.',
        en: '[Widget: CoworkModeMatch | Chat, Cowork, and Claude Code]',
        vi: '[Widget: CoworkModeMatch | So sánh Chat, Cowork và Claude Code]',
      },
    ],
  },
  {
    lessonSlug: '01-02-setting-up-claude-cowork',
    ops: [
      {
        start: 'You’re about to ask Cowork to write the **Q3 competitive memo**.',
        end: '**The folder is where Cowork has read AND write access.**',
        en: '[Widget: SetupFolderPicker | Pick a folder for Cowork]',
        vi: '[Widget: SetupFolderPicker | Chọn thư mục cho Cowork]',
      },
      {
        start: 'Connectors\n\nTry it',
        end: "A note for tools that don't have a connector:",
        en: '[Widget: SetupConnectorToggles | Toggle the connectors Cowork can reach]',
        vi: '[Widget: SetupConnectorToggles | Bật/tắt các connector Cowork sử dụng]',
      },
      {
        start: 'Permissions\n\nThe mode selector',
        end: 'The point of all of this: you can hand Claude a substantial piece of work',
        en: '[Widget: SetupPermissionsModel | Cowork permissions model]',
        vi: '[Widget: SetupPermissionsModel | Mô hình phân quyền trong Cowork]',
      },
    ],
  },
  {
    lessonSlug: '01-03-what-claude-cowork-can-do-for-you',
    ops: [
      {
        start: 'Three patterns of work that suit Cowork',
        end: 'The through-line across all three patterns is the same:',
        en: '[Widget: TaskPatternsExplorer | Three patterns of work that suit Cowork]',
        vi: '[Widget: TaskPatternsExplorer | Ba mẫu tác vụ phù hợp nhất với Cowork]',
      },
      {
        start: 'One task, any surface',
        end: 'If your organization manages Claude for you,',
        en: '[Widget: CloudTaskSurfaces | One task, any surface]',
        vi: '[Widget: CloudTaskSurfaces | Một phiên làm việc, mọi thiết bị]',
      },
    ],
  },
  {
    lessonSlug: '01-04-hand-claude-cowork-your-first-task',
    ops: [
      {
        start: 'Build the prompt',
        end: 'Leave a row empty and Cowork will usually ask you for it.',
        en: '[Widget: TaskLoopPromptBuilder | Build the prompt]',
        vi: '[Widget: TaskLoopPromptBuilder | Ghép prompt giao việc]',
      },
      {
        start: 'Cowork is asking you a few things',
        end: '## Steer mid-task',
        en: '[Widget: TaskLoopClarifyingQuestions | Clarifying questions]',
        vi: '[Widget: TaskLoopClarifyingQuestions | Câu hỏi làm rõ]',
      },
      {
        start: 'Steer mid-task\n\nHelp me draft',
        end: '## Review the finished deliverable',
        en: '[Widget: TaskLoopMidTaskSteering | Steer mid-task]',
        vi: '[Widget: TaskLoopMidTaskSteering | Điều chỉnh hướng đi giữa lúc chạy]',
      },
    ],
  },
  {
    lessonSlug: '02-01-get-better-results-faster',
    ops: [
      {
        start: 'Four ways Cowork learns about you',
        end: "They’re independent and they compound.",
        en: '[Widget: BetterResultsFourWays | Four ways Cowork learns about you]',
        vi: '[Widget: BetterResultsFourWays | Bốn mảnh ghép giúp Cowork hiểu việc hơn]',
      },
    ],
  },
  {
    lessonSlug: '02-02-standing-context-global-instructions-and-projects',
    ops: [
      {
        start: 'Global instructions\n\nProduct ManagerFinanceLegal',
        end: "Your global instructions don't need to be complete on day one.",
        en: '[Widget: ContextGlobalInstructions | Global instructions examples]',
        vi: '[Widget: ContextGlobalInstructions | Ví dụ Global Instructions]',
      },
      {
        start: 'Three workstreams, three project setups',
        end: 'Some streams of work that are good for a project:',
        en: '[Widget: ContextProjectSetups | Three workstreams, three project setups]',
        vi: '[Widget: ContextProjectSetups | Ba cấu hình Project theo loại công việc]',
      },
    ],
  },
  {
    lessonSlug: '02-03-skills-teach-claude-cowork-your-way',
    ops: [
      {
        start: 'Inside a skill',
        end: 'This is what makes skills so useful for codifying how your team works.',
        en: '[Widget: SkillsFolderExplorer | Inside a skill folder]',
        vi: '[Widget: SkillsFolderExplorer | Cấu trúc bên trong thư mục Skill]',
      },
    ],
  },
  {
    lessonSlug: '02-04-plugins-encode-your-team-s-expertise',
    ops: [
      {
        start: 'Two plugins, two shapes',
        end: '*Stay in the loop.*',
        en: '[Widget: PluginShapesExplorer | Two plugins, two shapes]',
        vi: '[Widget: PluginShapesExplorer | Hai dạng Plugin phổ biến]',
      },
    ],
  },
  {
    lessonSlug: '03-01-claude-in-chrome',
    ops: [
      {
        start: 'Cowork prompt',
        end: '## A few watch-outs',
        en: '[Widget: ChromeDashboardHandoff | Claude in Chrome + Cowork handoff]',
        vi: '[Widget: ChromeDashboardHandoff | Claude in Chrome phối hợp Cowork]',
      },
    ],
  },
  {
    lessonSlug: '04-01-best-practices-for-working-safely',
    ops: [
      {
        start: 'This Cowork task is about to run.',
        end: "As you think about the tasks *you're* going to hand to Cowork:",
        en: '[Widget: SafetySpotTheRisk | Spot the risks in a Cowork task]',
        vi: '[Widget: SafetySpotTheRisk | Nhận diện điểm rủi ro trong tác vụ Cowork]',
      },
    ],
  },
  {
    lessonSlug: '04-02-validating-skills-for-plugins',
    ops: [
      {
        start: 'Read an eval',
        end: "For each pair: pick the version you'd actually send",
        en: '[Widget: SkillEvalReview | Read an eval: with skill vs without skill]',
        vi: '[Widget: SkillEvalReview | Đánh giá đầu ra Skill (A/B Eval)]',
      },
    ],
  },
  {
    lessonSlug: '04-03-share-what-you-build-with-your-team',
    ops: [
      {
        start: 'Distribution paths',
        end: 'Whichever path applies, the goal is the same:',
        en: '[Widget: ShareDistributionPaths | Plugin distribution paths]',
        vi: '[Widget: ShareDistributionPaths | Cách chia sẻ Plugin trong tổ chức]',
      },
    ],
  },
  {
    lessonSlug: '04-04-wrap-up-and-next-steps',
    ops: [
      {
        start: 'What you’ve covered',
        end: '## Try it now',
        en: '[Widget: WrapUpModuleRecap | Course recap]',
        vi: '[Widget: WrapUpModuleRecap | Tổng kết 4 chặng hành trình Cowork]',
      },
    ],
  },
]);

// 2. Course 02: 3 native widgets in 03-03-code-review
applyCourseEdits('02-claude-code-101', [
  {
    lessonSlug: '03-03-code-review',
    ops: [
      {
        start: "Compare Claude's summary with the diff",
        end: '## Ask for a second opinion',
        en: "[Widget: SummaryOrDiff | Compare Claude's summary with the diff]",
        vi: '[Widget: SummaryOrDiff | Đối chiếu bản tóm tắt của Claude với diff thực tế]',
      },
      {
        start: '>/code-review',
        end: '## Decide what to do with each finding',
        en: '[Widget: ReviewOutput | /code-review findings]',
        vi: '[Widget: ReviewOutput | Kết quả /code-review]',
      },
      {
        start: 'Which pile does each of these findings belong in?',
        end: '## Recap',
        en: '[Widget: TriageFindings | Sort the four findings]',
        vi: '[Widget: TriageFindings | Phân loại 4 phát hiện]',
      },
    ],
  },
]);

// 3. Course 23: Clean 14 garbled flattened widgets into clean [Embedded: ...] interactive cards
applyCourseEdits('23-deploying-claude-enterprise-with-confidence', [
  {
    lessonSlug: '01-01-five-decisions-and-the-frame',
    ops: [
      {
        start: '**Click a decision** to see the question it asks',
        end: '## The frame you will use for every decision',
        en: '[Embedded: Five Decisions Map — interactive exercise](https://academy.claude.com/courses/deploying-claude-enterprise-with-confidence/five-decisions-and-the-frame)',
        vi: '[Nhúng: Bản đồ 5 quyết định triển khai — bài tập tương tác](https://academy.claude.com/courses/deploying-claude-enterprise-with-confidence/five-decisions-and-the-frame)',
      },
    ],
  },
  {
    lessonSlug: '01-02-owners-and-intake',
    ops: [
      {
        start: '**Answer about your organization.**',
        end: null,
        en: '[Embedded: Rollout Intake Questionnaire — interactive exercise](https://academy.claude.com/courses/deploying-claude-enterprise-with-confidence/owners-and-intake)',
        vi: '[Nhúng: Bảng khảo sát tiếp nhận triển khai — bài tập tương tác](https://academy.claude.com/courses/deploying-claude-enterprise-with-confidence/owners-and-intake)',
      },
    ],
  },
  {
    lessonSlug: '01-03-prerequisites',
    ops: [
      {
        start: '**Mark each prerequisite** in place or not yet.',
        end: 'Run down the six prerequisites and, for each',
        en: '[Embedded: Prerequisites Checklist — interactive exercise](https://academy.claude.com/courses/deploying-claude-enterprise-with-confidence/prerequisites)',
        vi: '[Nhúng: Danh sách kiểm tra điều kiện tiên quyết — bài tập tương tác](https://academy.claude.com/courses/deploying-claude-enterprise-with-confidence/prerequisites)',
      },
    ],
  },
  {
    lessonSlug: '02-01-one-organization-or-many',
    ops: [
      {
        start: 'One organization is the default. **Name any part of your company',
        end: '## 1 · Your decision',
        en: '[Embedded: Organization Count Triggers — interactive exercise](https://academy.claude.com/courses/deploying-claude-enterprise-with-confidence/one-organization-or-many)',
        vi: '[Nhúng: Xác định số lượng Organization — bài tập tương tác](https://academy.claude.com/courses/deploying-claude-enterprise-with-confidence/one-organization-or-many)',
      },
    ],
  },
  {
    lessonSlug: '02-02-your-groups',
    ops: [
      {
        start: 'Dana is an engineer on Payments & Trust, so she’s in both groups.',
        end: '## 1 · Your decision',
        en: '[Embedded: Group Union Explorer — interactive exercise](https://academy.claude.com/courses/deploying-claude-enterprise-with-confidence/your-groups)',
        vi: '[Nhúng: Khám phá quy tắc hợp nhất nhóm — bài tập tương tác](https://academy.claude.com/courses/deploying-claude-enterprise-with-confidence/your-groups)',
      },
    ],
  },
  {
    lessonSlug: '03-01-surfaces-each-group-gets',
    ops: [
      {
        start: '### Members\n\nPeople join a group two ways:',
        end: 'Platform’s seven members are all on the Custom role',
        en: '[Embedded: Member, Group & Role Chain — interactive exercise](https://academy.claude.com/courses/deploying-claude-enterprise-with-confidence/surfaces-each-group-gets)',
        vi: '[Nhúng: Chuỗi phân quyền Member · Group · Role — bài tập tương tác](https://academy.claude.com/courses/deploying-claude-enterprise-with-confidence/surfaces-each-group-gets)',
      },
    ],
  },
  {
    lessonSlug: '03-02-connectors',
    ops: [
      {
        start: '**Open or close any gate.**',
        end: '## 1 · Your decision',
        en: '[Embedded: Connector Three-Gate Simulator — interactive exercise](https://academy.claude.com/courses/deploying-claude-enterprise-with-confidence/connectors)',
        vi: '[Nhúng: Mô phỏng 3 cổng kiểm soát Connector — bài tập tương tác](https://academy.claude.com/courses/deploying-claude-enterprise-with-confidence/connectors)',
      },
    ],
  },
  {
    lessonSlug: '04-01-governing-customizations',
    ops: [
      {
        start: '**Switch the posture** and watch where the review gate sits',
        end: '## 1 · Your decision',
        en: '[Embedded: Governance Postures Explorer — interactive exercise](https://academy.claude.com/courses/deploying-claude-enterprise-with-confidence/governing-customizations)',
        vi: '[Nhúng: Khám phá các cơ chế kiểm duyệt tùy biến — bài tập tương tác](https://academy.claude.com/courses/deploying-claude-enterprise-with-confidence/governing-customizations)',
      },
    ],
  },
  {
    lessonSlug: '05-01-spend-caps',
    ops: [
      {
        start: 'The bar is one member’s spending limit; the two ticks are the group caps.',
        end: '## 1 · Your decision',
        en: '[Embedded: Group Caps & Member Overrides — interactive exercise](https://academy.claude.com/courses/deploying-claude-enterprise-with-confidence/spend-caps)',
        vi: '[Nhúng: Hạn mức nhóm & Ghi đè cá nhân — bài tập tương tác](https://academy.claude.com/courses/deploying-claude-enterprise-with-confidence/spend-caps)',
      },
    ],
  },
  {
    lessonSlug: '05-02-managing-spend',
    ops: [
      {
        start: 'Platform’s members hit their cap in month two',
        end: '## 1 · Your decision',
        en: '[Embedded: Spend Cap Response Playbook — interactive exercise](https://academy.claude.com/courses/deploying-claude-enterprise-with-confidence/managing-spend)',
        vi: '[Nhúng: Kịch bản xử lý khi chạm hạn mức chi tiêu — bài tập tương tác](https://academy.claude.com/courses/deploying-claude-enterprise-with-confidence/managing-spend)',
      },
    ],
  },
  {
    lessonSlug: '06-01-visibility-what-you-can-measure',
    ops: [
      {
        start: 'OpenTelemetry export How Cowork and Claude Code are running.',
        end: 'The Compliance API and OpenTelemetry are toggles',
        en: '[Embedded: Visibility Data Sources — interactive exercise](https://academy.claude.com/courses/deploying-claude-enterprise-with-confidence/visibility-what-you-can-measure)',
        vi: '[Nhúng: Nguồn dữ liệu đo lường & giám sát — bài tập tương tác](https://academy.claude.com/courses/deploying-claude-enterprise-with-confidence/visibility-what-you-can-measure)',
      },
    ],
  },
  {
    lessonSlug: '06-02-adoption-signals',
    ops: [
      {
        start: '**Pick a shape** a dashboard hands you',
        end: '## Pluto’s adoption read',
        en: '[Embedded: Adoption Signal Map — interactive exercise](https://academy.claude.com/courses/deploying-claude-enterprise-with-confidence/adoption-signals)',
        vi: '[Nhúng: Bản đồ tín hiệu mức độ sử dụng — bài tập tương tác](https://academy.claude.com/courses/deploying-claude-enterprise-with-confidence/adoption-signals)',
      },
    ],
  },
  {
    lessonSlug: '07-01-how-the-decisions-connect',
    ops: [
      {
        start: '**Pick a change**, one per decision.',
        end: '## Regulated functions: one posture, not five exceptions',
        en: '[Embedded: Decision Ripple Map — interactive exercise](https://academy.claude.com/courses/deploying-claude-enterprise-with-confidence/how-the-decisions-connect)',
        vi: '[Nhúng: Bản đồ tác động dây chuyền giữa các quyết định — bài tập tương tác](https://academy.claude.com/courses/deploying-claude-enterprise-with-confidence/how-the-decisions-connect)',
      },
    ],
  },
  {
    lessonSlug: '07-02-when-a-new-product-arrives',
    ops: [
      {
        start: 'Claude Tag arrives at Pluto: Claude inside Slack',
        end: '## Set up resources',
        en: '[Embedded: New Surface Impact Explorer — interactive exercise](https://academy.claude.com/courses/deploying-claude-enterprise-with-confidence/when-a-new-product-arrives)',
        vi: '[Nhúng: Đánh giá tác động khi ra mắt tính năng mới — bài tập tương tác](https://academy.claude.com/courses/deploying-claude-enterprise-with-confidence/when-a-new-product-arrives)',
      },
    ],
  },
]);

// 4. Course 24: Clean 2 lessons with garbled interactive DOM & raw JSON fallback blocks
applyCourseEdits('24-introduction-to-claude-tag', [
  {
    lessonSlug: '01-05-pick-the-right-place-for-the-work',
    ops: [
      {
        start: 'Where to start a piece of work',
        end: '### To recap',
        en: '[Embedded: Where to start a piece of work — interactive exercise](https://academy.claude.com/courses/introduction-to-claude-tag/pick-the-right-place-for-the-work)',
        vi: '[Nhúng: Chọn nơi bắt đầu công việc phù hợp — bài tập tương tác](https://academy.claude.com/courses/introduction-to-claude-tag/pick-the-right-place-for-the-work)',
      },
      {
        start: 'Y@Claude Which accounts renew in October',
        end: '## Before you move on',
        en: '[Embedded: Place the four requests — interactive exercise](https://academy.claude.com/courses/introduction-to-claude-tag/pick-the-right-place-for-the-work)',
        vi: '[Nhúng: Chọn kênh cho 4 yêu cầu mẫu — bài tập tương tác](https://academy.claude.com/courses/introduction-to-claude-tag/pick-the-right-place-for-the-work)',
      },
      {
        start: '---\n\n### Interactive Exercise Cards',
        end: null,
        en: '',
        vi: '',
      },
    ],
  },
  {
    lessonSlug: '03-01-write-a-request-claude-can-work-with',
    ops: [
      {
        start: 'What did the request leave out?',
        end: '## Step 3: Let Claude work',
        en: '[Embedded: What did the request leave out? — interactive exercise](https://academy.claude.com/courses/introduction-to-claude-tag/write-a-request-claude-can-work-with)',
        vi: '[Nhúng: Yêu cầu đã bỏ sót chi tiết nào? — bài tập tương tác](https://academy.claude.com/courses/introduction-to-claude-tag/write-a-request-claude-can-work-with)',
      },
      {
        start: 'Claude is partway through the prep and you would rather get it as a linked doc',
        end: '## Step 4: Review the result',
        en: '[Embedded: Redirect a running task — interactive exercise](https://academy.claude.com/courses/introduction-to-claude-tag/write-a-request-claude-can-work-with)',
        vi: '[Nhúng: Chỉnh hướng tác vụ đang chạy — bài tập tương tác](https://academy.claude.com/courses/introduction-to-claude-tag/write-a-request-claude-can-work-with)',
      },
      {
        start: '---\n\n### Interactive Exercises',
        end: null,
        en: '',
        vi: '',
      },
    ],
  },
]);

// 5. Course 26: Clean 4 lessons with garbled interactive widget & explainer-chrome spans
applyCourseEdits('26-building-effective-human-agent-teams', [
  {
    lessonSlug: '01-01-why-multiplayer-ai-matters',
    ops: [
      {
        start: '#launch-roomClaudeMultiplayer AIRavi',
        end: 'SummaryTranscript',
        includeEnd: true,
        en: '',
        vi: '',
      },
      {
        start: '### See the impact of siloed work as the team grows',
        end: '## Key takeaways',
        en: '[Embedded: See the impact of siloed work as the team grows — interactive exercise](https://academy.claude.com/courses/building-effective-human-agent-teams/why-multiplayer-ai-matters)',
        vi: '[Nhúng: Tác động của làm việc rời rạc khi nhóm mở rộng — bài tập tương tác](https://academy.claude.com/courses/building-effective-human-agent-teams/why-multiplayer-ai-matters)',
      },
    ],
  },
  {
    lessonSlug: '02-01-how-is-a-multiplayer-agent-different-from-traditional-ai-tools',
    ops: [
      {
        start: 'ClaudeClaude · launch tracker#launch-room',
        end: 'SummaryTranscript',
        includeEnd: true,
        en: '',
        vi: '',
      },
      {
        start: '### Take a capability away',
        end: '## Key takeaways',
        en: '[Embedded: Take a capability away — interactive exercise](https://academy.claude.com/courses/building-effective-human-agent-teams/how-multiplayer-agents-differ)',
        vi: '[Nhúng: Thử tắt từng năng lực của Multiplayer Agent — bài tập tương tác](https://academy.claude.com/courses/building-effective-human-agent-teams/how-multiplayer-agents-differ)',
      },
    ],
  },
  {
    lessonSlug: '02-02-what-a-strong-human-agent-team-looks-like',
    ops: [
      {
        start: '#launch-roomRaviMaraJordanSamClaude',
        end: 'SummaryTranscript',
        includeEnd: true,
        en: '',
        vi: '',
      },
      {
        start: '### Run your own launch',
        end: '## Key takeaways',
        en: '[Embedded: Run your own launch — interactive exercise](https://academy.claude.com/courses/building-effective-human-agent-teams/what-a-strong-team-looks-like)',
        vi: '[Nhúng: Tự điều hành tuần lễ ra mắt — bài tập tương tác](https://academy.claude.com/courses/building-effective-human-agent-teams/what-a-strong-team-looks-like)',
      },
    ],
  },
  {
    lessonSlug: '03-01-organizational-checklist',
    ops: [
      {
        start: 'Multiplayer AI readiness1Open and searchable',
        end: 'SummaryTranscript',
        includeEnd: true,
        en: '',
        vi: '',
      },
      {
        start: '### How ready is your team?',
        end: "Five statements to start a conversation with your team.",
        en: '[Embedded: Readiness Self-Check — interactive exercise](https://academy.claude.com/courses/building-effective-human-agent-teams/organizational-checklist)',
        vi: '[Nhúng: Tự đánh giá mức độ sẵn sàng — bài tập tương tác](https://academy.claude.com/courses/building-effective-human-agent-teams/organizational-checklist)',
      },
    ],
  },
]);
