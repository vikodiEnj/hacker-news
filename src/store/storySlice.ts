import { createSlice } from "@reduxjs/toolkit";
import { getStoryOrComment } from "../api/hnApi";
import { createAppAsyncThunk } from "../hooks/hooks";
import type { InitialStoryStateType, Story } from "../types/types";

export const fetchStory = createAppAsyncThunk(
  "story/fetchStory",
  async (id: number, thunkApi) => {
    try {
      const story = await getStoryOrComment<Story>(id);
      if (story === null || story.type !== "story")
        return thunkApi.rejectWithValue("Новость не найдена");
      return story;
    } catch (error) {
      return thunkApi.rejectWithValue("Не удалось загрузить новость");
    }
  },
);

const initialState: InitialStoryStateType = {
  story: null,
  loading: true,
  error: null,
};

const storySlice = createSlice({
  name: "story",
  initialState,
  reducers: {},
  extraReducers(builder) {
    builder
      .addCase(fetchStory.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchStory.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
        state.story = action.payload;
      })
      .addCase(fetchStory.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload ?? "Ошибка";
      });
  },
});

export default storySlice.reducer;
