import { configureStore } from '@reduxjs/toolkit';
import tasksReducer from './slice/tasksSlice.jsx';
import notificationsReducer from './slice/notificationsSlice.jsx';

export const store = configureStore({
     reducer: {
          tasks: tasksReducer,
          notifications: notificationsReducer,
     }
});