import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  error: null,
  loading: false,
  userDetails: {},
};

const userDetails = localStorage.getItem("access_token");

const Authslice = createSlice({
  name: "Auth",
  initialState,
  reducers: {
    logindetails: (state, action) => {
      state.userDetails = action.payload;
    },
    logoutUser: (state) => {
      state.userDetails = {};
    },
  },
});

export const { logindetails, logoutUser } = Authslice.actions;
export default Authslice.reducer;
