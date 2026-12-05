import { createSlice } from "@reduxjs/toolkit";

const projectsSlice = createSlice({
  name: "projects",
  initialState: {
    statusFilter: "all",
    categoryFilter: "all",
    searchQuery: "",
  },
  reducers: {
    setStatusFilter(state, action) {
      state.statusFilter = action.payload;
    },
    setCategoryFilter(state, action) {
      state.categoryFilter = action.payload;
    },
    setSearchQuery(state, action) {
      state.searchQuery = action.payload;
    },
    resetFilters(state) {
      state.statusFilter = "all";
      state.categoryFilter = "all";
      state.searchQuery = "";
    },
  },
});

export const {
  setStatusFilter,
  setCategoryFilter,
  setSearchQuery,
  resetFilters,
} = projectsSlice.actions;

export default projectsSlice.reducer;
