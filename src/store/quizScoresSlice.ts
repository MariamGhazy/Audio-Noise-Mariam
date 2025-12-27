// src/store/quizScoresSlice.ts
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export interface QuizAttempt { score: number; total: number; date: string; }
export type QuizScoresState = Record<string, QuizAttempt>;

export const initialQuizScoresState: QuizScoresState = {}; // start empty; initialize from UI

const quizScoresSlice = createSlice({
  name: "quizScores",
  initialState: initialQuizScoresState,
  reducers: {
    // Replace all quiz scores (e.g., after loading from storage/file)
    replaceAll: (_s, a: PayloadAction<QuizScoresState>) => a.payload,

    // Ensure there is an entry for each topic id (idempotent)
    initializeQuizScores: (s, a: PayloadAction<string[]>) => {
      for (const id of a.payload) {
        if (!s[id]) s[id] = { score: 0, total: 0, date: "" };
      }
    },

    // Record/overwrite the latest attempt for a topic
    addAttempt: (s, a: PayloadAction<{ topicId: string; score: number; total: number; date?: string }>) => {
      const { topicId, score, total, date } = a.payload;
      s[topicId] = { score, total, date: date ?? new Date().toISOString() };
    },

    // Hydrate from external source
    hydrateQuizScores: (_s, a: PayloadAction<QuizScoresState>) => a.payload,

    // Clear all scores
    clearQuizScores: () => ({}),
  },
});

export const {
  replaceAll,
  initializeQuizScores, // 👈 use this once you know the topic IDs
  addAttempt,
  hydrateQuizScores,
  clearQuizScores,
} = quizScoresSlice.actions;

export default quizScoresSlice.reducer;
