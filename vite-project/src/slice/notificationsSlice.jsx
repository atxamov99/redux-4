import { createSlice } from '@reduxjs/toolkit';

const notificationsSlice = createSlice({
     name: 'notifications',
     initialState: {
          count: 0,
     },
     reducers: {
          addNotification: (state) => {
               state.count += 1;
          },
          clearNotifications: (state) => {
               state.count = 0;
          }
     }
});

export const { addNotification, clearNotifications } = notificationsSlice.actions;
export default notificationsSlice.reducer;