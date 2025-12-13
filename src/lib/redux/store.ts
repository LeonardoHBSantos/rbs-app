// src/lib/redux/store.ts
import { configureStore } from '@reduxjs/toolkit';
import playerReducer from './slyce/playerSlice';
// (Aqui você importará outros reducers, como userSlice, newsSlice, etc.)

export const makeStore = () => {
  return configureStore({
    reducer: {
      player: playerReducer,
      // user: userReducer, // Exemplo futuro
    },
  });
};

// Tipos para o TypeScript
export type AppStore = ReturnType<typeof makeStore>;
export type RootState = ReturnType<AppStore['getState']>;
export type AppDispatch = AppStore['dispatch'];