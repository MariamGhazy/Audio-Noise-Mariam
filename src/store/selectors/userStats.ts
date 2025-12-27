// src/store/selectors/userStats.ts
import { createSelector } from '@reduxjs/toolkit';
import type { RootState } from '../../store';

export const selectUserName = (s: RootState) => s.user.userName;

export const selectProgressStats = createSelector(
  (s: RootState) => s.topics.topicProgress,
  (topicProgress) => {
    const ids = Object.keys(topicProgress ?? {});
    if (ids.length === 0) return { avg: 0, completed: 0, total: 0 };

    let sum = 0;
    let completed = 0;
    for (const id of ids) {
      const p = topicProgress[id];
      sum += p?.progress ?? 0;
      if (p?.status === 'completed') completed += 1;
    }
    const avg = Math.round(sum / ids.length);
    return { avg, completed, total: ids.length };
  }
);

export const selectQuizAverage = createSelector(
  (s: RootState) => s.quizScores,
  (scores) => {
    // average across all attempts across all topics (weighted by total questions)
    let sumCorrect = 0;
    let sumTotal = 0;
    for (const topicId of Object.keys(scores ?? {})) {
      // for (const a of attempts) {
        sumCorrect += scores[topicId].score ?? 0;
        sumTotal += scores[topicId].total ?? 0;
      // }
    }
    if (sumTotal === 0) return 0;
    return Math.round((sumCorrect / sumTotal) * 100);
  }
);

// Optional: naive streak from attempts' dates (consecutive days with any attempt)
// export const selectStreakDays = createSelector(
//   (s: RootState) => s.quizScores,
//   (scores) => {
//     const dates = new Set<string>();
//     Object.values(scores ?? {}).forEach((arr) =>
//       arr?.forEach((a) => {
//         if (a?.date) dates.add(new Date(a.date).toDateString());
//       })
//     );
//     if (dates.size === 0) return 0;

//     // count consecutive days up to today
//     let streak = 0;
//     const today = new Date();
//     for (let i = 0; ; i++) {
//       const d = new Date(today);
//       d.setDate(today.getDate() - i);
//       if (dates.has(d.toDateString())) streak++;
//       else break;
//     }
//     return streak;
//   }
// );
