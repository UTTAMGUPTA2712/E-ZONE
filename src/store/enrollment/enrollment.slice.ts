import { createSlice } from '@reduxjs/toolkit';
import { AddEnrollment, GetEnrollment, GetUserEnrollments, ApproveEnrollment, RejectEnrollment } from './enrollment.api';
import type { Enrollment } from './enrollment.api';

interface enrollmentType {
    enrollments: Array<Enrollment>;
    userEnrollments: Array<Enrollment>;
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
            state.enrollments = (action.payload || []).map((doc: any) => ({
                userId: doc.userId,
                courseId: doc.courseId,
                uuid: doc.uuid,
                enrolledAt: doc.enrolledAt,
                status: doc.status,
                // Add other Enrollment fields here if needed
            }));
        });

        builder.addCase(GetUserEnrollments.fulfilled, (state, action) => {
            state.enrollments = (action.payload || []).map((doc: any) => ({
                userId: doc.userId,
                courseId: doc.courseId,
                uuid: doc.uuid,
                enrolledAt: doc.enrolledAt,
                status: doc.status,
                // Add other Enrollment fields here if needed
            }));
        });

        builder.addCase(AddEnrollment.fulfilled, (state, action) => {
            state.enrollments.push(action.payload);
            state.userEnrollments.push(action.payload);
        });

        builder.addCase(ApproveEnrollment.fulfilled, (state, action) => {
            // Update the enrollment in both enrollments and userEnrollments arrays
            const updated = action.payload;
            state.enrollments = state.enrollments.map(e => e.uuid === updated.uuid ? updated : e);
            state.userEnrollments = state.userEnrollments.map(e => e.uuid === updated.uuid ? updated : e);
        });

        builder.addCase(RejectEnrollment.fulfilled, (state, action) => {
            // Update the enrollment in both enrollments and userEnrollments arrays
            const updated = action.payload;
            state.enrollments = state.enrollments.map(e => e.uuid === updated.uuid ? updated : e);
            state.userEnrollments = state.userEnrollments.map(e => e.uuid === updated.uuid ? updated : e);
        });
    }
});

export const { clearEnrollmentError } = enrollmentSlice.actions;
export default enrollmentSlice.reducer;