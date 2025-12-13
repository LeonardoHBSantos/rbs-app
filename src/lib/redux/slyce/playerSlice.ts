// src/lib/redux/slyce/playerSlice.ts
import { createSlice, PayloadAction } from '@reduxjs/toolkit';

interface PlayerState {
  isPlaying: boolean;
  isPlayerExpanded: boolean;
  volume: number; // 1. Adicionar estado de volume (0 a 1)
}

const initialState: PlayerState = {
  isPlaying: false,
  isPlayerExpanded: false,
  volume: 0.75, // 2. Começar com 75%
};

export const playerSlice = createSlice({
  name: 'player',
  initialState,
  reducers: {
    togglePlay: (state) => {
      state.isPlaying = !state.isPlaying;
    },
    setPlaying: (state, action: PayloadAction<boolean>) => {
      state.isPlaying = action.payload;
    },
    expandPlayer: (state) => {
      state.isPlayerExpanded = true;
    },
    collapsePlayer: (state) => {
      state.isPlayerExpanded = false;
    },
    // 3. Adicionar reducer para o volume
    setVolume: (state, action: PayloadAction<number>) => {
      state.volume = action.payload;
    },
  },
});

export const {
  togglePlay,
  setPlaying,
  expandPlayer,
  collapsePlayer,
  setVolume, // 4. Exportar a nova action
} = playerSlice.actions;

export default playerSlice.reducer;