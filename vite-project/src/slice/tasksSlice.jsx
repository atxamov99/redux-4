import { createSlice } from '@reduxjs/toolkit';

const tasksSlice = createSlice({
     name: 'tasks',
     initialState: {
          done: 0,
          dailyGoal: 10,
     },
     reducers: {
          completeTask: (state) => {
               state.done += 1;
          },
          resetDay: (state) => {
               state.done = 0;
          },
          setGoal: (state, action) => {
               state.dailyGoal = action.payload;
          }
     }
});

export const { completeTask, resetDay, setGoal } = tasksSlice.actions;
export default tasksSlice.reducer;