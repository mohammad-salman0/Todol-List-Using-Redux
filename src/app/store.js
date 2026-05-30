import { configureStore } from "@reduxjs/toolkit";
import todoReducer from "../features/todoslice";
//syntax for importing todoSlice.reducer

export const store = configureStore({
  reducer: todoReducer,
});
