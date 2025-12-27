// src/store/store.ts
import { configureStore } from '@reduxjs/toolkit';
import topicsReducer from './topicsSlice';
import quizScoresReducer from './quizScoresSlice';
import userReducer from './userSlice';

export const store = configureStore({
  reducer: {
    topics: topicsReducer,
    quizScores: quizScoresReducer,  // <-- make sure this key exists
    user: userReducer,
  },
});

// Strong, accurate RootState
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
