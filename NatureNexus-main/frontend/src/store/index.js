import { configureStore } from "@reduxjs/toolkit";
import userReducer from "./userSlice";

const preloadedState = {
    user: JSON.parse(localStorage.getItem("user")) || undefined,
}

const store = configureStore({
  reducer: {
    user: userReducer,
  },
  preloadedState,
});

export default store;
