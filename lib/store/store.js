import { configureStore } from "@reduxjs/toolkit";
import quoteReducer from "./slices/quoteSlice";
import projectsReducer from "./slices/projectsSlice";

export function makeStore() {
  return configureStore({
    reducer: {
      quote: quoteReducer,
      projects: projectsReducer,
    },
    devTools: process.env.NODE_ENV !== "production",
  });
}
