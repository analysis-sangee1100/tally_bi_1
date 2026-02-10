
import { configureStore, createSlice, PayloadAction } from '@reduxjs/toolkit';

interface AppState {
  isSyncing: boolean;
  lastSyncTime: string | null;
  error: string | null;
}

const initialState: AppState = {
  isSyncing: false,
  lastSyncTime: new Date().toLocaleTimeString(),
  error: null,
};

const appSlice = createSlice({
  name: 'app',
  initialState,
  reducers: {
    startSync: (state) => {
      state.isSyncing = true;
    },
    endSync: (state, action: PayloadAction<string>) => {
      state.isSyncing = false;
      state.lastSyncTime = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.error = action.payload;
    },
  },
});

export const { startSync, endSync, setError } = appSlice.actions;

export const store = configureStore({
  reducer: {
    app: appSlice.reducer,
  },
  // RTK includes thunk middleware by default, no need for manual import or configuration
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
