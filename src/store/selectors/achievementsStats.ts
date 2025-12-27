import { createSelector } from '@reduxjs/toolkit';
import { RootState } from '../../store';

export const selectTopicsFromLocalStorage = (state: RootState) => state.topics;
export const selectQuizScoresFromLocalStorage = (state: RootState) => state.quizScores;

// Selectors to calculate achievements

// Achievement 1: "First Steps" - Completed the first module
export const selectFirstStepsProgress = createSelector(
  selectTopicsFromLocalStorage,
  (topics) => {
    // topics can be either a stringified object or already an object
    const parsedTopics = typeof topics === 'string' ? JSON.parse(topics || '{}') : topics;
    const topicProgress = parsedTopics?.topicProgress ?? {};

    const isFirstModuleCompleted = Object.values(topicProgress).some(
      (progress) => typeof progress === 'object' && progress !== null && 'status' in progress && (progress as { status: string }).status === "completed"
    );
    
    return isFirstModuleCompleted ? 100 : 0;
  }
);

// Achievement 2: "Quiz Master" - Scored 80%+ in 5 quizzes
export const selectQuizMasterProgress = createSelector(
  selectQuizScoresFromLocalStorage,
  (quizScores) => {
    const parsedScores = typeof quizScores === 'string' ? JSON.parse(quizScores || '{}') : quizScores;
    const completedQuizzes = Object.keys(parsedScores).filter((topicId) => {
      const score = parsedScores[topicId];
      return score && (score.score / score.total) * 100 >= 80;
    });

    const progress = completedQuizzes.length >= 5 ? 100 : (completedQuizzes.length / 5) * 100;
    return progress;
  }
);

// Achievement 3: "Consistency" - Logged in 7 days in a row
export const selectConsistencyProgress = createSelector(
  selectQuizScoresFromLocalStorage,
  (quizScores) => {
    const parsedScores = typeof quizScores === 'string' ? JSON.parse(quizScores || '{}') : quizScores;
    const dates = new Set<string>();

    // Collect unique dates from quiz attempts
    Object.values(parsedScores).forEach((attempts) => {
      // If attempts is an array, iterate through each attempt
      if (Array.isArray(attempts)) {
        attempts.forEach((attempt: any) => {
          if (attempt.date) {
            const date = new Date(attempt.date).toDateString();
            dates.add(date);
          }
        });
      } else if (typeof attempts === 'object' && attempts !== null && 'date' in attempts) {
        // If attempts is a single object with a date property
        const attempt = attempts as { date?: string };
        if (attempt.date) {
          const date = new Date(attempt.date).toDateString();
          dates.add(date);
        }
      }
    });

    // Check if there are 7 consecutive days of attempts
    const streak = [...dates].sort().reverse();
    let consecutiveStreak = 0;
    const today = new Date().toDateString();

    for (let i = 0; i < streak.length; i++) {
      if (consecutiveStreak === 0) {
        if (new Date(streak[i]).toDateString() === today) {
          consecutiveStreak++;
        }
      } else {
        const prevDate = new Date(streak[i]);
        const lastDate = new Date(streak[i - 1]);
        const dayDiff = (prevDate.getTime() - lastDate.getTime()) / (1000 * 3600 * 24);
        
        if (dayDiff === 1) {
          consecutiveStreak++;
        } else {
          break;
        }
      }
    }
    
    return consecutiveStreak >= 7 ? 100 : (consecutiveStreak / 7) * 100;
  }
);

// Achievement 4: "Sharpshooter" - Completed 3 modules without retries
export const selectSharpshooterProgress = createSelector(
  selectQuizScoresFromLocalStorage,
  (quizScores) => {
    const parsedScores = typeof quizScores === 'string' ? JSON.parse(quizScores || '{}') : quizScores;
    const modulesWithoutRetries = Object.keys(parsedScores).filter((topicId) => {
      const score = parsedScores[topicId];
      return score.length === 1 && score[0].score === score[0].total; // No retries, perfect score
    });

    const progress = modulesWithoutRetries.length >= 3 ? 100 : (modulesWithoutRetries.length / 3) * 100;
    return progress;
  }
);

// Selector to calculate module progress (Module vs Progress chart)
export const selectModuleProgress = createSelector(
  selectTopicsFromLocalStorage,
  (topics) => {
    const parsedTopics = typeof topics === 'string' ? JSON.parse(topics || '{}') : topics;
    const topicProgress = parsedTopics?.topicProgress ?? {};

    return Object.keys(topicProgress).map((moduleId) => {
      const progress = topicProgress[moduleId]?.progress || 0;
      return { moduleId, progress };
    });
  }
);

// Selector to calculate quiz score percentage per module (Module vs Quiz Score Percent chart)
export const selectModuleQuizScores = createSelector(
  selectQuizScoresFromLocalStorage,
  (quizScores) => {
    const parsedScores = typeof quizScores === 'string' ? JSON.parse(quizScores || '{}') : quizScores;
    
    return Object.keys(parsedScores).map((moduleId) => {
      const score = parsedScores[moduleId] || { score: 0, total: 0 };
      const scorePercent = score.total > 0 ? Math.round((score.score / score.total) * 100) : 0;
      return { moduleId, scorePercent };
    });
  }
);
