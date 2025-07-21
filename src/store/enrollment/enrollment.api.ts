import { createAsyncThunk } from '@reduxjs/toolkit';
import { database } from 'src/libs';
import { GetDocuments, SetDocument, getFilteredDocuments } from 'src/utils';

export interface Enrollment {
    userId: string;
    courseId: string;
    uuid: string;
    enrolledAt: string;
    status: 'pending' | 'approved' | 'rejected';
}

export const GetEnrollment = createAsyncThunk('enrollment/getEnrollment', async () => {
    const { result, error } = await GetDocuments(database.enrollment);
    if (error) throw error;
    return result;
});

export const GetUserEnrollments = createAsyncThunk('enrollment/getUserEnrollments', async (userId: string) => {
    const { result, error } = await getFilteredDocuments(database.enrollment, {
        name: 'userId',
        operator: '==',
        value: userId
    });
    if (error) throw error;
    return result;
});

export const AddEnrollment = createAsyncThunk('enrollment/addEnrollment', async (data: { userId: string, courseId: string }) => {
    const uuid = `ENR_${Date.now()}`;
    const enrolledAt = new Date().toISOString();
    // Add status: 'pending' for new enrollments
    const newData: Enrollment = { ...data, uuid, enrolledAt, status: 'pending' };
    const result = await SetDocument(database.enrollment as IndexDbKeysType, newData, uuid);
    return result;
});

export const ApproveEnrollment = createAsyncThunk('enrollment/approveEnrollment', async (enrollment: any) => {
    const updatedData = { ...enrollment, status: 'approved' };
    const result = await SetDocument(database.enrollment as IndexDbKeysType, updatedData, enrollment.uuid);
    return result;
});

export const RejectEnrollment = createAsyncThunk('enrollment/rejectEnrollment', async (enrollment: any) => {
    const updatedData = { ...enrollment, status: 'rejected' };
    const result = await SetDocument(database.enrollment as IndexDbKeysType, updatedData, enrollment.uuid);
    return result;
});