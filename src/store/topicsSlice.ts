// src/store/topicsSlice.ts
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

type Status = "completed" | "current" | "available" | "locked";
export interface TopicProgress { status?: Status; progress?: number; }

export interface TopicsState {
  order: string[];
  topicProgress: Record<string, TopicProgress>;
  currentTopicId: string | null;
  currentChunkIndex: number;
  showQuiz: boolean;
}

export const initialTopicsState: TopicsState = {
  order: [],
  topicProgress: {}, // ✅ start empty, hydrate later
  currentTopicId: null,
  currentChunkIndex: 0,
  showQuiz: false,
};

const topicsSlice = createSlice({
  name: "topics",
  initialState: initialTopicsState,
  reducers: {
    // called once UI knows the list of topic IDs
    registerTopics(state, action: PayloadAction<string[]>) {
      const ids = action.payload;
      for (const id of ids) {
        if (!state.topicProgress[id]) {
          state.topicProgress[id] = { status: "available", progress: 0 };
        }
      }
      // optionally set a default order if none exists yet
      if (state.order.length === 0) state.order = ids;
    },

    setOrder: (s, a: PayloadAction<string[]>) => { s.order = a.payload; },
    setTopicProgress: (s, a: PayloadAction<{ id: string; progress?: number; status?: Status }>) => {
      const { id, progress, status } = a.payload;
      s.topicProgress[id] = {
        ...s.topicProgress[id],
        ...(progress !== undefined ? { progress } : {}),
        ...(status ? { status } : {}),
      };
    },
    markTopicCompleted: (s, a: PayloadAction<{ id: string }>) => {
      const { id } = a.payload;
      s.topicProgress[id] = { ...(s.topicProgress[id] ?? {}), status: "completed", progress: 100 };
    },
    setCurrentTopic(state, action: PayloadAction<string>) {
      state.currentTopicId = action.payload;
      state.currentChunkIndex = 0;
      state.showQuiz = false;
    },
    setCurrentChunk(state, action: PayloadAction<number>) {
      state.currentChunkIndex = Math.max(0, action.payload);
    },
    nextChunk(state) { state.currentChunkIndex += 1; },
    prevChunk(state) { state.currentChunkIndex = Math.max(0, state.currentChunkIndex - 1); },
    setShowQuiz(state, action: PayloadAction<boolean>) { state.showQuiz = action.payload; },

    hydrateTopicsState: (_s, a: PayloadAction<TopicsState>) => a.payload,
    resetTopicsState: () => initialTopicsState,
    replaceAll(_state, action: PayloadAction<TopicsState>) { return action.payload; },
  },
});

export const {
  registerTopics, // 👈 export this
  setOrder, setTopicProgress, markTopicCompleted,
  hydrateTopicsState, resetTopicsState, replaceAll,
  setCurrentTopic, setCurrentChunk, nextChunk, prevChunk, setShowQuiz
} = topicsSlice.actions;

export default topicsSlice.reducer;
