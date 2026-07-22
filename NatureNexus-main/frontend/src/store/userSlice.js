import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  username: null,
  email: null,
  role: null,
  donations: 0,
  localRank: null,
  globalRank: null,
  profilePicture: null,
};

const userSlice = createSlice({
  name: "user",
  initialState,
  reducers: {
    setUser: (state, action) => {
      return { ...state, ...action.payload };
    },
    clearUser: () => initialState,
  },
});

export const { setUser, clearUser } = userSlice.actions;
export default userSlice.reducer;