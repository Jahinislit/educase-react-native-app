import {createSlice, createAsyncThunk} from '@reduxjs/toolkit';
import {fetchPosts} from '../api/postApi';
import {Post} from '../types';

interface PostsState {
  data: Post[];
  page: number;
  loading: boolean;
  error: string | null;
  hasMore: boolean;
  isFetching: boolean,
}

const initialState: PostsState = {
  data: [],
  page: 1,
  loading: false,
  error: null,
  hasMore: true,
  isFetching: false,
  
};

export const loadPosts = createAsyncThunk(
  'posts/loadPosts',
  async (page: number) => {
    return await fetchPosts(page, 10);
  },
);

const postsSlice = createSlice({
  name: 'posts',
  initialState,
  reducers: {
    setFullState: (state, action) => {
        return action.payload;
    },
    setPosts: (state, action) => {
        state.data = action.payload;
    },
    resetPosts: state => {
      state.data = [];
      state.page = 1;
      state.hasMore = true;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(loadPosts.pending, state => {
        state.loading = true;
        state.error = null;
        state.isFetching = true;
      })
      .addCase(loadPosts.fulfilled, (state, action) => {
        state.loading = false;
        state.isFetching = false;
        state.data = [...state.data, ...action.payload];
        state.page += 1;

        if (action.payload.length === 0) {
          state.hasMore = false;
        }
      })
      .addCase(loadPosts.rejected, (state, action) => {
        state.loading = false;
        state.isFetching = false;
        state.error = action.error.message || 'Something went wrong';
      });
  },
});


export const {resetPosts, setPosts, setFullState} = postsSlice.actions;
export default postsSlice.reducer;