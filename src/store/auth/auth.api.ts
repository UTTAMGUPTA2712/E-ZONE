import { createAsyncThunk } from '@reduxjs/toolkit';

export const Login = createAsyncThunk('auth/login', async (data: any, { rejectWithValue }) => {
    try {
        const response = await fetch('/api/auth/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(data),
        });

        const result = await response.json();

        if (!response.ok) {
            return rejectWithValue(result.error);
        }

        return result;
    } catch (error) {
        console.log('error: ', error);
        return rejectWithValue('Login failed. Please try again.');
    }
});

export const SignUp = createAsyncThunk('auth/signup', async (data: any, { rejectWithValue }) => {
    try {
        const response = await fetch('/api/auth/signup', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(data),
        });

        const result = await response.json();

        if (!response.ok) {
            return rejectWithValue(result.error);
        }

        return result;
    } catch (error) {
        console.log('error: ', error);
        return rejectWithValue('Sign up failed. Please try again.');
    }
});

export const ForgotPassword = createAsyncThunk('auth/forgotPassword', async (data: { email: string }, { rejectWithValue }) => {
    try {
        const response = await fetch('/api/auth/forgot-password', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(data),
        });

        const result = await response.json();

        if (!response.ok) {
            return rejectWithValue(result.error);
        }

        return result;
    } catch (error) {
        console.log('error: ', error);
        return rejectWithValue('Password reset failed. Please try again.');
    }
});