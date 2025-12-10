import { createSlice } from '@reduxjs/toolkit';

// Define initial state interface
interface AppState {}

// Initial state
const initialState: AppState = {};

// Create slice
const appSlice = createSlice({
  name: 'app',
  initialState,
  reducers: {},
});

// Export actions
export const {} = appSlice.actions;

// Export selectors

// Export reducer
export const appReducer = appSlice.reducer;
