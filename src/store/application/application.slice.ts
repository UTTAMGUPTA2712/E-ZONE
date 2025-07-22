import { createSlice } from '@reduxjs/toolkit';
import { GetApplications, SubmitApplication, AdminSubmitApplication, ApproveApplication, RejectApplication } from './application.api';

interface applicationType {
    applications: Array<any>;
    loading: boolean;
    error: string | null;
}

const initialState: applicationType = {
    applications: [],
    loading: false,
    error: null
};

export const applicationSlice = createSlice({
    name: 'application',
    initialState,
    reducers: {
        clearApplicationError: (state) => {
            state.error = null;
        },
    },
    extraReducers: (builder) => {
        builder.addCase(GetApplications.pending, (state) => {
            state.loading = true;
        });
        builder.addCase(GetApplications.fulfilled, (state, action) => {
            state.loading = false;
            state.applications = action.payload || [];
        });
        builder.addCase(GetApplications.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload as string;
        });

        builder.addCase(SubmitApplication.fulfilled, (state, action) => {
            state.applications.push(action.payload);
        });

        builder.addCase(AdminSubmitApplication.fulfilled, (state, action) => {
            state.applications.push(action.payload);
        });

        builder.addCase(ApproveApplication.fulfilled, (state, action) => {
            const index = state.applications.findIndex((app) => app.uuid === action.payload.uuid);
            if (index !== -1) {
                state.applications[index] = action.payload;
            }
        });

        builder.addCase(RejectApplication.fulfilled, (state, action) => {
            const index = state.applications.findIndex((app) => app.uuid === action.payload.uuid);
            if (index !== -1) {
                state.applications[index] = action.payload;
            }
        });
    }
});

export const { clearApplicationError } = applicationSlice.actions;
export default applicationSlice.reducer;