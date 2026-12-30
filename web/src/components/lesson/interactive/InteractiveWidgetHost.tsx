import React from 'react';
import type { ReadingMode } from '../../../types/academy';
import {
  ConnectorReachBuilder,
  ResearchOrNot,
  ThinkingPartnerSorter,
} from './claude101/Claude101Widgets';
import {
  TagCapabilityList,
  TagCapabilityListChannel,
  TagMessageAnatomy,
  TagWhatChanges,
} from './claudetag/ClaudeTagLesson1Widgets';
import {
  TagChannelAtWork,
  TagDmUseCases,
  TagMessageBuilderBrief,
  TagMessageBuilderFetch,
  TagMessageBuilderJob,
  TagYourConnectors,
} from './claudetag/ClaudeTagDmPublicWidgets';
import { TagPlaceTheWork, TagWhereToAsk } from './claudetag/ClaudeTagPlaceWidgets';
import {
  TagMemoryInAction,
  TagRoutineParts,
  TagTellClaude,
  TagTuneJob,
  TagTwoChannels,
  TagWhatClaudeCanUse,
} from './claudetag/ClaudeTagChannelShapeWidgets';
import {
  TagBriefDiagnose,
  TagConfigurePage,
  TagHabitChecklist,
  TagOwnershipFleet,
  TagOwnershipSpan,
  TagRedirectRunning,
} from './claudetag/ClaudeTagOwnershipWidgets';
import {
  CapabilitiesLimitationsFramework,
  CharacterTrainingStages,
  PropertyCollisionArena,
} from './capabilities/CapabilitiesFrameworkWidgets';
import {
  QuickCheckKnowledge,
  QuickCheckNextToken,
  QuickCheckSteerability,
  QuickCheckWorkingMemory,
} from './capabilities/CapabilitiesQuickCheckWidgets';
import {
  MarkovBridgeCompare,
  MarkovKnobsLab,
  MarkovPhoneSim,
  MarkovSamplingLab,
  MarkovScaleUp,
  MarkovTrainMatrix,
} from './capabilities/MarkovTryItOutWidgets';
import {
  EmbeddingCosineSim,
  EmbeddingEncoding2D,
  EmbeddingRetrieval2D,
  EmbeddingSpace3D,
  EmbeddingTextVectors,
} from './capabilities/EmbeddingSpaceWidgets';
import {
  ContextMemoryTest,
  ContextPlacementPatterns,
  LetterVsSpiritScenarios,
  SerialPositionCurve,
} from './capabilities/ContextAndSteerabilityWidgets';
import {
  SdlcDesignPromptCard,
  SdlcEvalCheckerScript,
  SdlcEvalLogCheck,
  SdlcMetricsDetectionScript,
} from './sdlc/SdlcReadMoreWidgets';
import { ReviewOutput, SummaryOrDiff, TriageFindings } from './code101/CodeReviewWidgets';
import {
  BetterResultsFourWays,
  ChromeDashboardHandoff,
  ContextGlobalInstructions,
  ContextProjectSetups,
  PluginShapesExplorer,
  SkillsFolderExplorer,
} from './cowork/CoworkCustomizeWidgets';
import { CoworkModeMatch } from './cowork/CoworkModeMatch';
import {
  SafetySpotTheRisk,
  ShareDistributionPaths,
  SkillEvalReview,
  WrapUpModuleRecap,
} from './cowork/CoworkSafetyShareWidgets';
import {
  SetupConnectorToggles,
  SetupFolderPicker,
  SetupPermissionsModel,
} from './cowork/CoworkSetupWidgets';
import { CoworkTaskAnatomy } from './cowork/CoworkTaskAnatomy';
import {
  CloudTaskSurfaces,
  TaskLoopClarifyingQuestions,
  TaskLoopMidTaskSteering,
  TaskLoopPromptBuilder,
  TaskPatternsExplorer,
} from './cowork/CoworkWorkflowWidgets';
import { InteractiveErrorBoundary } from './widgetShared';

interface InteractiveWidgetHostProps {
  widgetId: string;
  readingMode: ReadingMode;
  titleEn: string;
  titleVi: string;
}

const REGISTRY: Record<string, React.FC<{ readingMode: ReadingMode }>> = {
  // 04-introduction-to-claude-cowork (20)
  CoworkTaskAnatomy,
  CoworkModeMatch,
  SetupFolderPicker,
  SetupConnectorToggles,
  SetupPermissionsModel,
  TaskPatternsExplorer,
  CloudTaskSurfaces,
  TaskLoopPromptBuilder,
  TaskLoopClarifyingQuestions,
  TaskLoopMidTaskSteering,
  BetterResultsFourWays,
  ContextGlobalInstructions,
  ContextProjectSetups,
  SkillsFolderExplorer,
  PluginShapesExplorer,
  ChromeDashboardHandoff,
  SafetySpotTheRisk,
  SkillEvalReview,
  ShareDistributionPaths,
  WrapUpModuleRecap,
  // 02-claude-code-101 (3)
  SummaryOrDiff,
  ReviewOutput,
  TriageFindings,
  // 01-claude-101 (3)
  ThinkingPartnerSorter,
  ConnectorReachBuilder,
  ResearchOrNot,
  // 24-introduction-to-claude-tag (21)
  TagWhatChanges,
  TagMessageAnatomy,
  TagCapabilityList,
  TagCapabilityListChannel,
  TagDmUseCases,
  TagMessageBuilderBrief,
  TagMessageBuilderFetch,
  TagMessageBuilderJob,
  TagChannelAtWork,
  TagYourConnectors,
  TagWhereToAsk,
  TagPlaceTheWork,
  TagWhatClaudeCanUse,
  TagMemoryInAction,
  TagTellClaude,
  TagTwoChannels,
  TagTuneJob,
  TagRoutineParts,
  TagBriefDiagnose,
  TagRedirectRunning,
  TagConfigurePage,
  TagOwnershipFleet,
  TagOwnershipSpan,
  TagHabitChecklist,
  // 18-ai-capabilities-and-limitations (22)
  CapabilitiesLimitationsFramework,
  CharacterTrainingStages,
  PropertyCollisionArena,
  QuickCheckNextToken,
  QuickCheckKnowledge,
  QuickCheckWorkingMemory,
  QuickCheckSteerability,
  MarkovPhoneSim,
  MarkovTrainMatrix,
  MarkovSamplingLab,
  MarkovScaleUp,
  MarkovKnobsLab,
  MarkovBridgeCompare,
  EmbeddingEncoding2D,
  EmbeddingRetrieval2D,
  EmbeddingSpace3D,
  EmbeddingTextVectors,
  EmbeddingCosineSim,
  ContextMemoryTest,
  SerialPositionCurve,
  ContextPlacementPatterns,
  LetterVsSpiritScenarios,
  // 25-ai-native-sdlc-playbook (4)
  SdlcDesignPromptCard,
  SdlcEvalCheckerScript,
  SdlcEvalLogCheck,
  SdlcMetricsDetectionScript,
};

const InteractiveWidgetHost: React.FC<InteractiveWidgetHostProps> = ({
  widgetId,
  readingMode,
  titleEn,
  titleVi,
}) => {
  const Component = REGISTRY[widgetId];
  if (!Component) {
    const title = readingMode === 'en' ? titleEn : titleVi || titleEn;
    return (
      <div
        className="my-5 rounded-xl border p-4 text-xs"
        style={{
          borderColor: 'var(--border)',
          backgroundColor: 'var(--surface)',
          color: 'var(--ink-secondary)',
        }}
      >
        Interactive widget: <strong>{title}</strong> ({widgetId})
      </div>
    );
  }

  return (
    <InteractiveErrorBoundary widgetId={widgetId}>
      <Component readingMode={readingMode} />
    </InteractiveErrorBoundary>
  );
};

export default InteractiveWidgetHost;
