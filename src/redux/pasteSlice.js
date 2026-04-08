import { createSlice } from "@reduxjs/toolkit";
import toast from "react-hot-toast";
const initialState = {
  pastes: localStorage.getItem("paste")
    ? JSON.parse(localStorage.getItem("paste"))
    : [],
};

export const pasteSlice = createSlice({
  name: "paste",
  initialState,
  reducers: {
    addToPastes: (state, action) => {
      const paste = action.payload;
      state.pastes.push(paste);
      localStorage.setItem("paste", JSON.stringify(state.pastes));
      toast("Paste Created successfully");
    },
    removeFromPastes: (state, action) => {},
    updateToPastes: (state, action) => {},
    resetAllPastes: (state, action) => {},
  },
});

export const { addToPastes, removeFromPastes, updateToPastes, resetAllPastes } =
  pasteSlice.actions;

export default pasteSlice.reducer;
