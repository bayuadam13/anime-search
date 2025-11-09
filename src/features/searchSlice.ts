import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';
import { Anime } from '../types/anime';

interface SearchState {
  results: Anime[];
  loading: boolean;
  error: string | null;
}

const initialState: SearchState = {
  results: [],
  loading: false,
  error: null,
};

export const fetchAnime = createAsyncThunk(
  'search/fetchAnime',
  async (query: string, { rejectWithValue }) => {
    try {
      const res = await axios.get(`https://api.jikan.moe/v4/anime?q=${query}&limit=12`);
      return res.data.data.map((item: any) => ({
        mal_id: item.mal_id,
        title: item.title,
        image_url: item.images.jpg.image_url,
        synopsis: item.synopsis,
      }));
    } catch (err: any) {
      return rejectWithValue(err.message);
    }
  }
);

const searchSlice = createSlice({
  name: 'search',
  initialState,
  reducers: {},
  extraReducers: builder => {
    builder
      .addCase(fetchAnime.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchAnime.fulfilled, (state, action) => {
        state.loading = false;
        state.results = action.payload;
      })
      .addCase(fetchAnime.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload as string;
      });
  },
});

export default searchSlice.reducer;
