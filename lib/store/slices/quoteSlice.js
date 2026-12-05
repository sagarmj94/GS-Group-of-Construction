import { createSlice } from "@reduxjs/toolkit";

const initialForm = {
  fullName: "",
  phone: "",
  email: "",
  projectType: "",
  location: "",
  budget: "",
  description: "",
};

const quoteSlice = createSlice({
  name: "quote",
  initialState: {
    form: initialForm,
    status: "idle",
    referenceId: null,
    error: null,
  },
  reducers: {
    updateField(state, action) {
      const { name, value } = action.payload;
      state.form[name] = value;
    },
    prefillProjectType(state, action) {
      state.form.projectType = action.payload;
    },
    submitStart(state) {
      state.status = "loading";
      state.error = null;
    },
    submitSuccess(state, action) {
      state.status = "succeeded";
      state.referenceId = action.payload;
    },
    submitFailure(state, action) {
      state.status = "failed";
      state.error = action.payload;
    },
    resetQuote(state) {
      state.form = initialForm;
      state.status = "idle";
      state.referenceId = null;
      state.error = null;
    },
  },
});

export const {
  updateField,
  prefillProjectType,
  submitStart,
  submitSuccess,
  submitFailure,
  resetQuote,
} = quoteSlice.actions;

export default quoteSlice.reducer;
