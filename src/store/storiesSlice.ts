import { createSlice } from "@reduxjs/toolkit";
import { getNewStoryIds, getStoryOrComment } from "../api/hnApi";
import { createAppAsyncThunk } from "../hooks/hooks";
import type { Story, InitialStoriesStateType } from "../types/types";

export const fetchStories = createAppAsyncThunk(
  "stories/fetchStories",
  async (_, thunkApi) => {
    try {
      const storiesIds = (await getNewStoryIds()).slice(0, 100);
      const storiesRaw = await Promise.all(
        storiesIds.map((item) => getStoryOrComment<Story>(item)),
      );
      const storiesData = storiesRaw.filter((item) => item !== null);
      return storiesData;
    } catch (error) {
      return thunkApi.rejectWithValue("Не удалось загрузить новости");
    }
  },
);

const initialState: InitialStoriesStateType = {
  stories: [],
  loading: true,
  error: null,
};

const storiesSlice = createSlice({
  name: "stories",
  initialState,
  reducers: {},
  extraReducers(builder) {
    builder
      .addCase(fetchStories.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchStories.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
        state.stories = action.payload;
      })
      .addCase(fetchStories.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload ?? "Ошибка";
      });
  },
});

export default storiesSlice.reducer;
