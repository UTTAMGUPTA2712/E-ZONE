import { createAsyncThunk } from '@reduxjs/toolkit';
import { database } from 'src/libs';
import { GetDocument } from 'src/utils';

export const Login = createAsyncThunk('auth/login', async (data: any, { rejectWithValue }) => {
    try {
        const { result, error } = await GetDocument(database.user, data.email);
        if (result && result.password === data.password) {
            return result;
        }
        return rejectWithValue('Invalid Credentials');
    } catch (error) {
        console.log('error: ', error);
        return rejectWithValue('Error Occured');
    }
});
