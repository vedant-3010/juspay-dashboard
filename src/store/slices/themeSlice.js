// store/slices/themeSlice.js
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  darkMode: localStorage.getItem('theme') === 'dark' || false,
  sidebarCollapsed: localStorage.getItem('sidebarCollapsed') === 'true' || false,
  primaryColor: '#1890ff',
};

const themeSlice = createSlice({
  name: 'theme',
  initialState,
  reducers: {
    toggleTheme: (state) => {
      state.darkMode = !state.darkMode;
      localStorage.setItem('theme', state.darkMode ? 'dark' : 'light');
      document.documentElement.setAttribute('data-theme', state.darkMode ? 'dark' : 'light');
    },
    setTheme: (state, action) => {
      state.darkMode = action.payload;
      localStorage.setItem('theme', action.payload ? 'dark' : 'light');
      document.documentElement.setAttribute('data-theme', action.payload ? 'dark' : 'light');
    },
    toggleSidebar: (state) => {
      state.sidebarCollapsed = !state.sidebarCollapsed;
      localStorage.setItem('sidebarCollapsed', state.sidebarCollapsed.toString());
    },
    setSidebarCollapsed: (state, action) => {
      state.sidebarCollapsed = action.payload;
      localStorage.setItem('sidebarCollapsed', action.payload.toString());
    },
    setPrimaryColor: (state, action) => {
      state.primaryColor = action.payload;
      localStorage.setItem('primaryColor', action.payload);
    },
  },
});

export const { toggleTheme, setTheme, toggleSidebar, setSidebarCollapsed, setPrimaryColor } = themeSlice.actions;
export default themeSlice.reducer;