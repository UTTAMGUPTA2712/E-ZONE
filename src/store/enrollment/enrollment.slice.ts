import { createSlice } from '@reduxjs/toolkit';
import { AddEnrollment, GetEnrollment, GetUserEnrollments } from './enrollment.api';

interface enrollmentType {
    enrollments: Array<any>;
    userEnrollments: Array<any>;
    loading: boolean;
    error: string | null;
}

const initialState: enrollmentType = {
    enrollments: [],
    userEnrollments: [],
    loading: false,
    error: null
};

export const enrollmentSlice = createSlice({
    name: 'enrollment',
    initialState,
    reducers: {
        clearEnrollmentError: (state) => {
            state.error = null;
        },
    },
    extraReducers: (builder) => {
        builder.addCase(GetEnrollment.fulfilled, (state, action) => {
            state.enrollments = action.payload || [];
        });

        builder.addCase(GetUserEnrollments.fulfilled, (state, action) => {
            state.userEnrollments = action.payload || [];
        });

        builder.addCase(AddEnrollment.fulfilled, (state, action) => {
            state.enrollments.push(action.payload);
            state.userEnrollments.push(action.payload);
        });
    }
});

export const { clearEnrollmentError } = enrollmentSlice.actions;
export default enrollmentSlice.reducer;