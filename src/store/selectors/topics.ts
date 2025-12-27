// store/selectors/topics.ts
import type { RootState } from "../index";

export const selectOrder = (s: RootState) => s.topics.order;
export const selectTopicProgress = (s: RootState) => s.topics.topicProgress;
export const selectCurrentTopicId = (s: RootState) => s.topics.currentTopicId;
export const selectCurrentChunkIndex = (s: RootState) => s.topics.currentChunkIndex;
export const selectShowQuiz = (s: RootState) => s.topics.showQuiz;