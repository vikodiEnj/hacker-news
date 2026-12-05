import {
  useSelector,
  useDispatch,
  type TypedUseSelectorHook,
} from "react-redux";
import { createAsyncThunk } from "@reduxjs/toolkit";
import type { RootState, AppDispatch } from "../store/store";

export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;
// export const useAppSelector = useSelector.withTypes<RootState>()

export const useAppDispatch = () => useDispatch<AppDispatch>();

export const createAppAsyncThunk = createAsyncThunk.withTypes<{
  state: RootState;
  dispatch: AppDispatch;
  rejectValue: string;
}>();
