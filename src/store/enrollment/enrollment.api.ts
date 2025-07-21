import { createAsyncThunk } from '@reduxjs/toolkit';
import { database } from 'src/libs';
import { GetDocuments, SetDocument, getFilteredDocuments } from 'src/utils';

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
    const newData = { ...data, uuid, enrolledAt };
    const result = await SetDocument(database.enrollment as IndexDbKeysType, newData, uuid);
    return result;
});