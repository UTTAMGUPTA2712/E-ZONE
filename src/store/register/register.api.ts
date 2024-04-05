import { createAsyncThunk } from '@reduxjs/toolkit';
import { database } from 'src/libs';
import { GetDocuments, SetDocument } from 'src/utils';

export const GetRegister = createAsyncThunk('register/getRegister', async () => {
    const { result, error } = await GetDocuments(database.register, null, 10);
    return result;
});

export const AddRegister = createAsyncThunk('register/addRegister', async (data: any) => {
    const { result, error } = await SetDocument(database.register as IndexDbKeysType, data, data.uuid);
    return result;
});

export const UpdateRegister = createAsyncThunk('register/updateRegister', async (data: any) => {
    const { result, error } = await SetDocument(database.register as IndexDbKeysType, data, data.uuid);
    return result;
});
