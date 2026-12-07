import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const WEB_DIR = path.resolve(__dirname, '..');
const OUT_COPY_PATH = path.join(WEB_DIR, 'src', 'data', 'interactive', 'widgetCopyEn.json');
const ACADEMY_ORIGIN = 'https://academy.claude.com';

const TARGET_WIDGETS = [
  // introduction-to-claude-cowork (20)
  { course: 'introduction-to-claude-cowork', name: 'CoworkTaskAnatomy' },
  { course: 'introduction-to-claude-cowork', name: 'CoworkModeMatch' },
  { course: 'introduction-to-claude-cowork', name: 'SetupFolderPicker' },
  { course: 'introduction-to-claude-cowork', name: 'SetupConnectorToggles' },
  { course: 'introduction-to-claude-cowork', name: 'SetupPermissionsModel' },
  { course: 'introduction-to-claude-cowork', name: 'TaskPatternsExplorer' },
  { course: 'introduction-to-claude-cowork', name: 'CloudTaskSurfaces' },
  { course: 'introduction-to-claude-cowork', name: 'TaskLoopPromptBuilder' },
  { course: 'introduction-to-claude-cowork', name: 'TaskLoopClarifyingQuestions' },
  { course: 'introduction-to-claude-cowork', name: 'TaskLoopMidTaskSteering' },
  { course: 'introduction-to-claude-cowork', name: 'BetterResultsFourWays' },
  { course: 'introduction-to-claude-cowork', name: 'ContextGlobalInstructions' },
  { course: 'introduction-to-claude-cowork', name: 'ContextProjectSetups' },
  { course: 'introduction-to-claude-cowork', name: 'SkillsFolderExplorer' },
  { course: 'introduction-to-claude-cowork', name: 'PluginShapesExplorer' },
  { course: 'introduction-to-claude-cowork', name: 'ChromeDashboardHandoff' },
  { course: 'introduction-to-claude-cowork', name: 'SafetySpotTheRisk' },
  { course: 'introduction-to-claude-cowork', name: 'SkillEvalReview' },
  { course: 'introduction-to-claude-cowork', name: 'ShareDistributionPaths' },
  { course: 'introduction-to-claude-cowork', name: 'WrapUpModuleRecap' },
  // claude-code-101 (3)
  { course: 'claude-code-101', name: 'SummaryOrDiff', lessonFilter: '07-code-review' },
  { course: 'claude-code-101', name: 'ReviewOutput', lessonFilter: '07-code-review' },
  { course: 'claude-code-101', name: 'TriageFindings', lessonFilter: '07-code-review' },
  // claude-101 (3)
  { course: 'claude-101', name: 'ThinkingPartnerSorter' },
  { course: 'claude-101', name: 'ConnectorReachBuilder' },
  { course: 'claude-101', name: 'ResearchOrNot' },
];

async function fetchText(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`HTTP ${res.status} for ${url}`);
  return await res.text();
}

function parseCopyMdx(mdxStr) {
  const dict = {};
  const re = /<Copy\s+k="([^"]+)">([\s\S]*?)<\/Copy>/g;
  let m;
  while ((m = re.exec(mdxStr)) !== null) {
    const k = m[1];
    const v = m[2].replace(/\r\n/g, '\n').replace(/\s+/g, ' ').trim();
    dict[k] = v;
  }
  return dict;
}

async function main() {
  const pageHtml = await fetchText(`${ACADEMY_ORIGIN}/courses/introduction-to-claude-cowork/what-is-cowork`);
  const rwMatch = pageHtml.match(/\/assets\/v1\/ResourceWidget-[a-z0-9]+\.js/);
  if (!rwMatch) throw new Error('Could not find ResourceWidget-*.js in page HTML');
  const rwUrl = `${ACADEMY_ORIGIN}${rwMatch[0]}`;
  console.log(`[extract-widgets] Fetching ${rwUrl}`);
  const rwJs = await fetchText(rwUrl);

  // Extract _shared copy for 07-code-review
  const sharedMatch = rwJs.match(/content\/courses\/claude-code-101\/lessons\/07-code-review\/components\/_shared-copy-[a-z0-9]+\.js/);
  let sharedCodeReviewCopy = {};
  if (sharedMatch) {
    const sharedJs = await fetchText(`${ACADEMY_ORIGIN}/assets/v1/${sharedMatch[0]}`);
    sharedCodeReviewCopy = parseCopyMdx(sharedJs);
    console.log(`[extract-widgets] Loaded _shared-copy for 07-code-review (${Object.keys(sharedCodeReviewCopy).length} keys)`);
  }

  const outCopy = {};
  const chunkMeta = [];

  for (const w of TARGET_WIDGETS) {
    const lessonPart = w.lessonFilter ? `lessons\\/${w.lessonFilter}\\/` : `(?:lessons\\/[^/]+\\/)?`;
    const copyRe = new RegExp(`content\\/courses\\/${w.course}\\/${lessonPart}components\\/${w.name}-copy-[a-z0-9]+\\.js`);
    const compRe = new RegExp(`content\\/courses\\/${w.course}\\/${lessonPart}components\\/${w.name}-[a-z0-9]+\\.js`);

    const copyMatch = rwJs.match(copyRe);
    const compMatch = rwJs.match(compRe);

    if (!copyMatch) {
      throw new Error(`Missing copy chunk for ${w.course}/${w.name}`);
    }

    const copyJs = await fetchText(`${ACADEMY_ORIGIN}/assets/v1/${copyMatch[0]}`);
    const parsed = parseCopyMdx(copyJs);

    if (w.course === 'claude-code-101') {
      outCopy[w.name] = { ...sharedCodeReviewCopy, ...parsed };
    } else {
      outCopy[w.name] = parsed;
    }

    chunkMeta.push({
      name: w.name,
      course: w.course,
      keys: Object.keys(outCopy[w.name]).length,
      compUrl: compMatch ? `${ACADEMY_ORIGIN}/assets/v1/${compMatch[0]}` : null,
    });
  }

  fs.mkdirSync(path.dirname(OUT_COPY_PATH), { recursive: true });
  fs.writeFileSync(OUT_COPY_PATH, JSON.stringify(outCopy, null, 2) + '\n', 'utf8');
  console.log(`[extract-widgets] Wrote ${Object.keys(outCopy).length} widgets to ${OUT_COPY_PATH}`);
  for (const m of chunkMeta) {
    console.log(`  - ${m.name} (${m.course}): ${m.keys} keys | ${m.compUrl}`);
  }
}

main().catch((err) => {
  console.error('[extract-widgets] Error:', err);
  process.exit(1);
});
