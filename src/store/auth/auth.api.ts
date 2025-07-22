import { createAsyncThunk } from '@reduxjs/toolkit';
import { database } from 'src/libs';
import { GetDocument, SetDocument, comparePassword, generateRandomPassword, hashPassword, sendPasswordResetEmail } from 'src/utils';
import { UserRole } from 'src/libs/roles';

export const Login = createAsyncThunk('auth/login', async (data: any, { rejectWithValue }) => {
    try {
        const { result, error } = await GetDocument(database.user, data.email);
        if (!result) {
            return rejectWithValue('Account not found. Please sign up first.');
        }
        
        if (result.password && await comparePassword(data.password, result.password)) {
            return result;
        }
        return rejectWithValue('Invalid password. Please try again.');
    } catch (error) {
        console.log('error: ', error);
        return rejectWithValue('Login failed. Please try again.');
    }
});

export const SignUp = createAsyncThunk('auth/signup', async (data: any, { rejectWithValue }) => {
    try {
        // Check if user already exists
        const { result: existingUser } = await GetDocument(database.user, data.email);
        if (existingUser) {
            return rejectWithValue('Account already exists. Please login instead.');
        }

        // Hash password
        const hashedPassword = await hashPassword(data.password);
        
        const userData = {
            email: data.email,
            name: data.name,
            password: hashedPassword,
            role: UserRole.User,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };

        await SetDocument(database.user as IndexDbKeysType, userData, data.email);
        
        // Return user data without password
        const { password, ...userWithoutPassword } = userData;
        return userWithoutPassword;
    } catch (error) {
        console.log('error: ', error);
        return rejectWithValue('Sign up failed. Please try again.');
    }
});

export const ForgotPassword = createAsyncThunk('auth/forgotPassword', async (data: { email: string }, { rejectWithValue }) => {
    try {
        const { result: user, error } = await GetDocument(database.user, data.email);
        if (!user) {
            return rejectWithValue('Account not found with this email address.');
        }

        // Generate new password
        const newPassword = generateRandomPassword();
        const hashedPassword = await hashPassword(newPassword);
        
        // Update user password
        const updatedUser = {
            ...user,
            password: hashedPassword,
            passwordResetAt: new Date().toISOString(),
            updatedAt: new Date().toISOString()
        };
        
        await SetDocument(database.user as IndexDbKeysType, updatedUser, data.email);
        
        // Send email with new password
        await sendPasswordResetEmail(data.email, newPassword, user.name || user.email);
        
        return { success: true };
    } catch (error) {
        console.log('error: ', error);
        return rejectWithValue('Password reset failed. Please try again.');
    }
});