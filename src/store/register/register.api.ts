import { createAsyncThunk } from '@reduxjs/toolkit';
import { database, indexDbKeys } from 'src/libs';
import { GetDocuments, SetDocument, addIndexValue, getIndexValue } from 'src/utils';

export const GetRegister = createAsyncThunk('register/getRegister', async () => {
    const { result, error } = await GetDocuments(database.register, null, 10);
    return result;
});

export const AddRegister = createAsyncThunk('register/addRegister', async (data: any) => {
    const currentYear = new Date().getFullYear();
    const indexKey = indexDbKeys[database.register as IndexDbKeysType];
    const { result: index } = await getIndexValue(indexKey);
    const id = `EZA${currentYear}${String(index + 1).padStart(4, '0')}`;
    const newData = { ...data, uuid: id };
    const { result, error } = await SetDocument(database.register as IndexDbKeysType, newData, id);
    await addIndexValue(indexKey);
    return result;
});

export const UpdateRegister = createAsyncThunk('register/updateRegister', async (data: any) => {
    const { result, error } = await SetDocument(database.register as IndexDbKeysType, data, data.uuid);
    return result;
});
