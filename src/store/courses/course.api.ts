import { createAsyncThunk } from '@reduxjs/toolkit';
import { database } from 'src/libs';
import { GetDocuments, SetDocument } from 'src/utils';

export const GetCourse = createAsyncThunk('courses/getCourse', async () => {
    const { result, error } = await GetDocuments(database.course, null, 10);
    return result;
});

export const AddCourse = createAsyncThunk('courses/addCourse', async (data: any) => {
    const response = await SetDocument(database.course as IndexDbKeysType, data, data.uuid);
    return response;
});

export const UpdateCourse = createAsyncThunk('courses/updateCourse', async (data: any) => {
    const response = await SetDocument(database.course as IndexDbKeysType, data, data.uuid);
    return response;
});
