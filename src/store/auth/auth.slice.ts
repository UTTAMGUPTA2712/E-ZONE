import { createSlice } from '@reduxjs/toolkit';
import { Login, SignUp, ForgotPassword } from './auth.api';

interface authType {
    user: any;
    error: string | null;
    loading: boolean;
}

const initialState: authType = {
    user: null,
    error: null,
    loading: false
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
        setLoading: (state, action) => {
            state.loading = action.payload;
        },
    },
    extraReducers: (builder) => {
        // Login
        builder.addCase(Login.pending, (state) => {
            state.loading = true;
            state.error = null;
        });
        builder.addCase(Login.fulfilled, (state, action) => {
            state.loading = false;
            state.user = action.payload;
            state.error = null;
        });
        builder.addCase(Login.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload as string;
        });

        // Sign Up
        builder.addCase(SignUp.pending, (state) => {
            state.loading = true;
            state.error = null;
        });
        builder.addCase(SignUp.fulfilled, (state, action) => {
            state.loading = false;
            state.user = action.payload;
            state.error = null;
        });
        builder.addCase(SignUp.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload as string;
        });

        // Forgot Password
        builder.addCase(ForgotPassword.pending, (state) => {
            state.loading = true;
            state.error = null;
        });
        builder.addCase(ForgotPassword.fulfilled, (state) => {
            state.loading = false;
            state.error = null;
        });
        builder.addCase(ForgotPassword.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload as string;
        });
    }
});

export const { logUser, logout, clearError, setLoading } = authSlice.actions;
export default authSlice.reducer;
