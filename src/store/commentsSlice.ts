import { createSlice } from "@reduxjs/toolkit";
import { getStoryOrComment } from "../api/hnApi";
import { createAppAsyncThunk } from "../hooks/hooks";
import type { InitialStoryCommentType, StoryComment } from "../types/types";

export const fetchComments = createAppAsyncThunk(
  "comments/fetchComments",
  async (ids: number[], thunkApi) => {
    try {
      const commentsRaw = await Promise.all(
        ids.map((id) => getStoryOrComment<StoryComment>(id)),
      );
      const commentsData = commentsRaw.filter((comment) => comment !== null);
      return commentsData;
    } catch (error) {
      return thunkApi.rejectWithValue("Не удалось загрузить комментарии");
    }
  },
);

const initialState: InitialStoryCommentType = {
  comments: {},
  loading: false,
  error: null,
};

const commentsSlice = createSlice({
  name: "comments",
  initialState,
  reducers: {},
  extraReducers(builder) {
    builder
      .addCase(fetchComments.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchComments.fulfilled, (state, action) => {
        state.loading = false;
        state.error = null;
        action.payload.forEach((comment) => {
          state.comments[comment.id] = comment;
        });
      })
      .addCase(fetchComments.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload ?? "Ошибка";
      });
  },
});

export default commentsSlice.reducer;
