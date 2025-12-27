// src/store/quizScoresSlice.ts
import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { hydrate } from '@tanstack/react-query';

// src/store/userSlice.ts (snippet)
const userSlice = createSlice({
  name: 'user',
  initialState: { userName: '' },
  reducers: {
    setUserName(state, action: PayloadAction<string>) {
      state.userName = action.payload;
    },
    updateUserName(state, action: PayloadAction<string | null>) {
      state.userName = action.payload;
    },
    hydrateUser(state, action: PayloadAction<{ userName: string }>) {
      state.userName = action.payload.userName;
    },
      // Add a reset action for logout
    logoutUser(state) {
      state.userName = '';
    },
  },
});
export const { setUserName, updateUserName, hydrateUser, logoutUser } = userSlice.actions;
export default userSlice.reducer;
