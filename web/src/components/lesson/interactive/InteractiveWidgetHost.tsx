import React from 'react';
import type { ReadingMode } from '../../../types/academy';
import {
  ConnectorReachBuilder,
  ResearchOrNot,
  ThinkingPartnerSorter,
} from './claude101/Claude101Widgets';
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
