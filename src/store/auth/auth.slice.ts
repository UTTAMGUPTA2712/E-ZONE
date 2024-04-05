import { createSlice } from '@reduxjs/toolkit';
import { Login } from './auth.api';

interface authType {
    user: any;
    error: string | null;
}

const initialState: authType = {
    user: null,
    error: null
};

export const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        logUser: (state, action) => {
            state.user = action.payload;
        },
        logout: () => initialState,
        clearError: (state) => {
            state.error = null;
        },
    },
    extraReducers: (builder) => {
        builder.addCase(Login.fulfilled, (state, action) => {
            state.user = action.payload;
        });

        builder.addCase(Login.rejected, (state, action) => {
            console.log('action.payload: ', action.payload);
            state.error = action.payload as string;
        });
    }
});

export const { logUser, logout, clearError } = authSlice.actions;
export default authSlice.reducer;
