import { configureStore } from "@reduxjs/toolkit";
import transactionReducer from "../features/transactionSlice"
import userReducer from "../features/userSlice";

export const store = configureStore({
  reducer: {
    transactions: transactionReducer,
    user: userReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;