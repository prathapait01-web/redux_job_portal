import { createSlice } from "@reduxjs/toolkit";

const initialState = [];

const appliedSlice = createSlice({
  name: "applied",
  initialState,
  reducers: {
    applyJob: (state, action) => {
      const exists = state.find(job => job.id === action.payload.id);
      if (!exists) state.push(action.payload);
    },
    removeAppliedJob: (state, action) => {
      return state.filter(job => job.id !== action.payload);
    },
  },
});

export const { applyJob, removeAppliedJob } = appliedSlice.actions;
export default appliedSlice.reducer;
