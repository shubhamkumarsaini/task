// src/admin/redux/store.js
import { configureStore } from '@reduxjs/toolkit';
import adminAuthReducer from "./slice/adminAuthSlice"

const adminStore = configureStore({
  reducer: {
    adminAuth: adminAuthReducer,
  },
});

export default adminStore;
