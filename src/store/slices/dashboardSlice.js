// store/slices/dashboardSlice.js
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { dashboardApi } from '../../services/api/dashboardApi';

// Async thunks
export const fetchDashboardData = createAsyncThunk(
  'dashboard/fetchData',
  async (_, { rejectWithValue }) => {
    try {
      const response = await dashboardApi.getDashboardData();
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response.data);
    }
  }
);

export const fetchRevenueData = createAsyncThunk(
  'dashboard/fetchRevenue',
  async (timeRange, { rejectWithValue }) => {
    try {
      const response = await dashboardApi.getRevenueData(timeRange);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.response.data);
    }
  }
);

const initialState = {
  stats: {
    customers: 0,
    orders: 0,
    revenue: 0,
    growth: 0,
  },
  revenueData: [],
  projectionsData: [],
  salesData: [],
  topProducts: [],
  locationData: [],
  activities: [],
  contacts: [],
  loading: false,
  error: null,
  lastUpdated: null,
};

const dashboardSlice = createSlice({
  name: 'dashboard',
  initialState,
  reducers: {
    clearError: (state) => {
      state.error = null;
    },
    updateStats: (state, action) => {
      state.stats = { ...state.stats, ...action.payload };
    },
    addActivity: (state, action) => {
      state.activities.unshift(action.payload);
      if (state.activities.length > 10) {
        state.activities = state.activities.slice(0, 10);
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchDashboardData.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchDashboardData.fulfilled, (state, action) => {
        state.loading = false;
        state.stats = action.payload.stats;
        state.revenueData = action.payload.revenueData;
        state.projectionsData = action.payload.projectionsData;
        state.salesData = action.payload.salesData;
        state.topProducts = action.payload.topProducts;
        state.locationData = action.payload.locationData;
        state.activities = action.payload.activities;
        state.contacts = action.payload.contacts;
        state.lastUpdated = new Date().toISOString();
      })
      .addCase(fetchDashboardData.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || 'Failed to fetch dashboard data';
      })
      .addCase(fetchRevenueData.fulfilled, (state, action) => {
        state.revenueData = action.payload;
      });
  },
});

export const { clearError, updateStats, addActivity } = dashboardSlice.actions;
export default dashboardSlice.reducer;