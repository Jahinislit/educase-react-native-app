import {configureStore} from '@reduxjs/toolkit';
import postsReducer from './postSlice';

export const store = configureStore({
  reducer: {
    posts: postsReducer,
  },
});

// 🔹 Types (VERY IMPORTANT for TS)
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;