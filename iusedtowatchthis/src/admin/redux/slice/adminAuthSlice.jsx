import { createSlice } from '@reduxjs/toolkit';

const isClient = typeof window !== 'undefined'; // Check if running on the client-side

const initialState = {
  isLoggedIn: isClient && localStorage.getItem('adminAccessToken') ? true : false,
  token: isClient ? localStorage.getItem('adminAccessToken') : null,
  adminDetails: isClient ? JSON.parse(localStorage.getItem('adminData')) : null,
};

const adminAuthSlice = createSlice({
  name: 'adminAuth',
  initialState,
  reducers: {
    adminLogin: (state, action) => {
      state.isLoggedIn = true;
      state.token = action.payload.token;
      state.adminDetails = action.payload.adminDetails;

      if (isClient) {
        localStorage.setItem('adminAccessToken', action.payload.token);
        localStorage.setItem('adminData', JSON.stringify(action.payload.adminDetails));
      }
    },
    adminLogout: (state) => {
      state.isLoggedIn = false;
      state.token = null;
      state.adminDetails = null;

      if (isClient) {
        localStorage.removeItem('adminAccessToken');
        localStorage.removeItem('adminData');
      }
    },
  },
});

export const { adminLogin, adminLogout } = adminAuthSlice.actions;

export default adminAuthSlice.reducer;
  
