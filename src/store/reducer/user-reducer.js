import { createSlice } from "@reduxjs/toolkit";

const savedData = JSON.parse(localStorage.getItem("users"));

const initialState = savedData || {
  userList: [],
  count: 0,
};

const user = createSlice({
  name: "userList",
  initialState,
  reducers: {
    addUser: (state, action) => {
      const isAvalable = state.userList.find(
        (item) => item?.userName === action?.payload.userName
      );

      if (!isAvalable) {
        state.userList.push(action.payload);
        state.count++;

        localStorage.setItem("users", JSON.stringify(state));
      }
    },

    updateUser: (state, action) => {
      state.userList = state.userList.map((item) =>
        item.id === action.payload.id ? { ...item, ...action.payload } : item
      );

      localStorage.setItem("users", JSON.stringify(state));
    },

    deleteUser: (state, action) => {
      state.userList = state.userList.filter((item) => item.id !== action.payload);
      state.count--;

      localStorage.setItem("users", JSON.stringify(state));
    },
  },
});

export default user.reducer;

export const { addUser, updateUser, deleteUser } = user.actions;
