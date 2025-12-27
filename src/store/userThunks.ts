// src/store/userThunks.ts
import { createAsyncThunk } from '@reduxjs/toolkit';
import { readUsersFile, type UserRecord } from '../file/userFile';
import { setUserName, logoutUser } from './userSlice';
import { replaceAll as setAllTopics } from './topicsSlice';
import { replaceAll as setAllQuizScores } from './quizScoresSlice';
import { resetTopicsState as resetTopics } from './topicsSlice';
import { clearQuizScores as resetQuizScores } from './quizScoresSlice';
export const loadUserFromFile = createAsyncThunk(
  'user/loadFromFile',
  async (userName: string, { dispatch }) => {
    const users = await readUsersFile();
    const rec = users.find((u) => u.userName === userName);
    if (!rec) {
      // You can also choose to create the record here, but you said creation already happens elsewhere.
      throw new Error(`User "${userName}" not found in users.json`);
    }

    // topics in file is stringified TopicsState
    const topicsState = JSON.parse(rec.topics);
    const quizScoresState = JSON.parse(rec.quizscore);

    dispatch(setUserName(rec.userName));
    dispatch(setAllTopics(topicsState));        // hydrate topics/order/progress
    dispatch(setAllQuizScores(quizScoresState));  // hydrate quiz scores
    return rec as UserRecord;
  }
);
export const logout = createAsyncThunk(
  'user/logout',
  async (_, { dispatch }) => {
    // Dispatch actions to reset all states
    console.log('Logging out user, clearing state');
    dispatch(setUserName(null));          // Clear userName in userSlice
    dispatch(resetTopics());         // Clear topics data
    dispatch(resetQuizScores());     // Clear quiz scores data
  }
);