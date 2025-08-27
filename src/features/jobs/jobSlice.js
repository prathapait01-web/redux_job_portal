import { createSlice } from "@reduxjs/toolkit";

const initialState = [
  { id: 1, title: "Frontend Developer", company: "Google" },
  { id: 2, title: "Backend Developer", company: "Microsoft" },
  { id: 3, title: "Fullstack Developer", company: "Amazon" },
];

const jobSlice = createSlice({
  name: "jobs",
  initialState,
  reducers: {
    addJob: (state, action) => {
      state.push(action.payload);
    },
  },
});

export const { addJob } = jobSlice.actions;
export default jobSlice.reducer;
