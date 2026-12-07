import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { COURSE_REVIEW_QUIZ_SLUG } from '../../constants/academy';
import { saveQuizAttempt } from '../../lib/storage';
import type { QuizAttemptState, QuizData, ReadingMode } from '../../types/academy';
import { QuizActiveQuestion } from './quiz/QuizActiveQuestion';
import { QuizHeaderBanner } from './quiz/QuizHeaderBanner';
import { QuizResultsView } from './quiz/QuizResultsView';
import {
  type DisplayQuestion,
  type QuizMode,
  type ReviewFilter,
  seededShuffle,
} from './quiz/types';

interface QuizRunnerProps {
  courseId: string;
  lessonSlug: string;
  quiz: QuizData;
  readingMode: ReadingMode;
  fontSize: number;
  savedAttempt?: QuizAttemptState;
  autoCompleteLesson?: boolean;
  officialUrl?: string;
}

export const QuizRunner: React.FC<QuizRunnerProps> = React.memo(
  ({
    courseId,
    lessonSlug,
    quiz,
    readingMode,
    fontSize,
    savedAttempt,
    autoCompleteLesson = true,
    officialUrl,
  }) => {
    const [mode, setMode] = useState<QuizMode>('practice');
    const [shuffleEnabled, setShuffleEnabled] = useState(false);
    const [shuffleSeed, setShuffleSeed] = useState(1);
    const [activeIds, setActiveIds] = useState<string[] | null>(null);
    const [currentIndex, setCurrentIndex] = useState(0);
    const [answers, setAnswers] = useState<Record<string, string>>({});
    const [checkedMap, setCheckedMap] = useState<Record<string, boolean>>({});
    const [flaggedMap, setFlaggedMap] = useState<Record<string, boolean>>({});
    const [submitted, setSubmitted] = useState(false);
    const [reviewFilter, setReviewFilter] = useState<ReviewFilter>('all');
    const [peekMap, setPeekMap] = useState<Record<string, boolean>>({});
    const [showUnansweredConfirm, setShowUnansweredConfirm] = useState(false);
    const [justMarkedComplete, setJustMarkedComplete] = useState(false);

    useEffect(() => {
      setActiveIds(null);
      setCurrentIndex(0);
      setAnswers({});
      setCheckedMap({});
      setFlaggedMap({});
      setSubmitted(false);
      setReviewFilter('all');
      setPeekMap({});
      setShowUnansweredConfirm(false);
      setJustMarkedComplete(false);
    }, [courseId, lessonSlug, quiz.quizId]);

    const isBilingualAll = readingMode === 'side-by-side' || readingMode === 'interleaved';
    const primaryLang: 'vi' | 'en' = readingMode === 'en' ? 'en' : 'vi';

    const displayQuestions = useMemo<DisplayQuestion[]>(() => {
      const base = quiz.questions.map((q, idx) => ({
        ...q,
        originalIndex: idx + 1,
        displayOptions: shuffleEnabled
          ? seededShuffle(q.options, shuffleSeed + idx * 31)
          : q.options,
      }));
      const filtered = activeIds ? base.filter((q) => activeIds.includes(q.id)) : base;
      return shuffleEnabled ? seededShuffle(filtered, shuffleSeed) : filtered;
    }, [quiz.questions, activeIds, shuffleEnabled, shuffleSeed]);

    const safeIdx = Math.min(currentIndex, Math.max(displayQuestions.length - 1, 0));
    const currentQ = displayQuestions[safeIdx] || null;

    const answeredCount = useMemo(
      () => displayQuestions.filter((q) => Boolean(answers[q.id])).length,
      [displayQuestions, answers]
    );

    const checkedCount = useMemo(
      () => displayQuestions.filter((q) => Boolean(checkedMap[q.id])).length,
      [displayQuestions, checkedMap]
    );

    const scoreCount = useMemo(
      () => displayQuestions.filter((q) => answers[q.id] === q.correctOptionId).length,
      [displayQuestions, answers]
    );

    const wrongQuestions = useMemo(
      () => displayQuestions.filter((q) => answers[q.id] !== q.correctOptionId),
      [displayQuestions, answers]
    );

    const totalCount = displayQuestions.length;
    const scorePct = totalCount > 0 ? Math.round((scoreCount / totalCount) * 100) : 0;
    const passed = scorePct >= quiz.passingPercentage;

    const handleReset = useCallback(
      (nextActiveIds: string[] | null = null, nextMode?: QuizMode): void => {
        if (nextMode) setMode(nextMode);
        setActiveIds(nextActiveIds);
        setCurrentIndex(0);
        setAnswers({});
        setCheckedMap({});
        setFlaggedMap({});
        setSubmitted(false);
        setReviewFilter('all');
        setShowUnansweredConfirm(false);
        setJustMarkedComplete(false);
        if (shuffleEnabled) {
          setShuffleSeed((s) => s + 1);
        }
      },
      [shuffleEnabled]
    );

    const handleToggleShuffle = useCallback((): void => {
      setShuffleEnabled((prev) => !prev);
      setShuffleSeed((s) => s + 1);
      setCurrentIndex(0);
    }, []);

    const handleSelectOption = useCallback(
      (qId: string, optId: string): void => {
        if (submitted) return;
        if (mode === 'practice' && checkedMap[qId]) return;
        setAnswers((prev) => ({ ...prev, [qId]: optId }));
        setShowUnansweredConfirm(false);
      },
      [submitted, mode, checkedMap]
    );

    const handleCheckCurrent = useCallback((): void => {
      if (!currentQ || !answers[currentQ.id]) return;
      setCheckedMap((prev) => ({ ...prev, [currentQ.id]: true }));
    }, [currentQ, answers]);

    const finalizeAndSubmit = useCallback((): void => {
      const allChecked: Record<string, boolean> = {};
      for (const q of displayQuestions) {
        allChecked[q.id] = true;
      }
      setCheckedMap(allChecked);
      setSubmitted(true);
      setShowUnansweredConfirm(false);
      setReviewFilter('all');

      if (!activeIds && totalCount > 0) {
        const result = saveQuizAttempt(courseId, lessonSlug, {
          score: scoreCount,
          totalQuestions: totalCount,
          passingPercentage: quiz.passingPercentage,
          answers,
          autoCompleteLesson,
        });
        if (result.passed && autoCompleteLesson && lessonSlug !== COURSE_REVIEW_QUIZ_SLUG) {
          setJustMarkedComplete(true);
        }
      }
    }, [
      displayQuestions,
      activeIds,
      totalCount,
      courseId,
      lessonSlug,
      scoreCount,
      quiz.passingPercentage,
      answers,
      autoCompleteLesson,
    ]);

    const handleRequestSubmit = useCallback((): void => {
      const unanswered = totalCount - answeredCount;
      if (unanswered > 0 && !showUnansweredConfirm) {
        setShowUnansweredConfirm(true);
        return;
      }
      finalizeAndSubmit();
    }, [totalCount, answeredCount, showUnansweredConfirm, finalizeAndSubmit]);

    const togglePeek = useCallback((qId: string): void => {
      setPeekMap((prev) => ({ ...prev, [qId]: !prev[qId] }));
    }, []);

    const toggleFlag = useCallback((qId: string): void => {
      setFlaggedMap((prev) => ({ ...prev, [qId]: !prev[qId] }));
    }, []);

    const cancelUnansweredConfirm = useCallback((): void => {
      setShowUnansweredConfirm(false);
    }, []);

    const effectiveUrl = officialUrl || quiz.academyUrl;

    return (
      <div className="mt-6 space-y-5">
        <QuizHeaderBanner
          quiz={quiz}
          activeIds={activeIds}
          mode={mode}
          shuffleEnabled={shuffleEnabled}
          savedAttempt={savedAttempt}
          onReset={handleReset}
          onToggleShuffle={handleToggleShuffle}
        />

        {submitted ? (
          <QuizResultsView
            displayQuestions={displayQuestions}
            wrongQuestions={wrongQuestions}
            answers={answers}
            scoreCount={scoreCount}
            totalCount={totalCount}
            scorePct={scorePct}
            passingPercentage={quiz.passingPercentage}
            passed={passed}
            justMarkedComplete={justMarkedComplete}
            effectiveUrl={effectiveUrl}
            reviewFilter={reviewFilter}
            isBilingualAll={isBilingualAll}
            primaryLang={primaryLang}
            peekMap={peekMap}
            fontSize={fontSize}
            onSetReviewFilter={setReviewFilter}
            onTogglePeek={togglePeek}
            onReset={handleReset}
          />
        ) : currentQ ? (
          <QuizActiveQuestion
            displayQuestions={displayQuestions}
            currentQ={currentQ}
            safeIdx={safeIdx}
            totalCount={totalCount}
            answeredCount={answeredCount}
            checkedCount={checkedCount}
            mode={mode}
            answers={answers}
            checkedMap={checkedMap}
            flaggedMap={flaggedMap}
            peekMap={peekMap}
            showUnansweredConfirm={showUnansweredConfirm}
            isBilingualAll={isBilingualAll}
            primaryLang={primaryLang}
            fontSize={fontSize}
            onSelectIndex={setCurrentIndex}
            onSelectOption={handleSelectOption}
            onCheckCurrent={handleCheckCurrent}
            onToggleFlag={toggleFlag}
            onTogglePeek={togglePeek}
            onRequestSubmit={handleRequestSubmit}
            onFinalizeSubmit={finalizeAndSubmit}
            onCancelUnansweredConfirm={cancelUnansweredConfirm}
          />
        ) : null}
      </div>
    );
  }
);
