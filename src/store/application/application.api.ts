import { createAsyncThunk } from '@reduxjs/toolkit';
import { database } from 'src/libs';
import { GetDocuments } from 'src/utils';

export const GetApplications = createAsyncThunk('application/getApplications', async () => {
    const { result, error } = await GetDocuments(database.application);
    if (error) throw error;
    return result;
});

export const SubmitApplication = createAsyncThunk('application/submitApplication', async (data: any, { rejectWithValue }) => {
    try {
        const response = await fetch('/api/applications/submit', {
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
        return rejectWithValue('Failed to submit application. Please try again.');
    }
});

export const AdminSubmitApplication = createAsyncThunk('application/adminSubmitApplication', async (data: any, { rejectWithValue }) => {
    try {
        const response = await fetch('/api/applications/admin-submit', {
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
        return rejectWithValue('Failed to submit application. Please try again.');
    }
});

export const ApproveApplication = createAsyncThunk('application/approveApplication', async (application: any, { rejectWithValue }) => {
    try {
        const response = await fetch('/api/applications/approve', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(application),
        });

        const result = await response.json();

        if (!response.ok) {
            return rejectWithValue(result.error);
        }

        return result;
    } catch (error) {
        return rejectWithValue('Failed to approve application. Please try again.');
    }
});

export const RejectApplication = createAsyncThunk('application/rejectApplication', async (application: any, { rejectWithValue }) => {
    try {
        const response = await fetch('/api/applications/reject', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(application),
        });

        const result = await response.json();

        if (!response.ok) {
            return rejectWithValue(result.error);
        }

        return result;
    } catch (error) {
        return rejectWithValue('Failed to reject application. Please try again.');
    }
});