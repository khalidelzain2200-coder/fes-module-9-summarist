import { createSlice, PayloadAction } from "@reduxjs/toolkit";

export type FontSizeOption = "small" | "medium" | "large" | "xlarge";

interface PlayerState {
  fontSize: FontSizeOption;
}

const initialState: PlayerState = {
  fontSize: "small",
};

const playerSlice = createSlice({
  name: "player",
  initialState,
  reducers: {
    setFontSize(state, action: PayloadAction<FontSizeOption>) {
      state.fontSize = action.payload;
    },
  },
});

export const { setFontSize } = playerSlice.actions;
export default playerSlice.reducer;
