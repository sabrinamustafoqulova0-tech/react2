import { configureStore } from "@reduxjs/toolkit";
import todoSlice from "./reduser/TodoSlice";

export const store = configureStore({
  reducer: {
    todos: todoSlice,
  },
});

// типы (очень важно для TypeScript)
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;