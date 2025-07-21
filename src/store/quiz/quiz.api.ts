import { createAsyncThunk } from '@reduxjs/toolkit';
import { database } from 'src/libs';
import { GetDocuments, SetDocument, DeleteDocument } from 'src/utils';

export const GetQuiz = createAsyncThunk('quiz/getQuiz', async () => {
    const { result, error } = await GetDocuments(database.quiz);
    if (error) throw error;
    return result;
});

export const AddQuiz = createAsyncThunk('quiz/addQuiz', async (data: any) => {
    const uuid = `QUIZ_${Date.now()}`;
    const createdAt = new Date().toISOString();
    const newData = { ...data, uuid, createdAt, questions: [] };
    const result = await SetDocument(database.quiz as IndexDbKeysType, newData, uuid);
    return result;
});

export const UpdateQuiz = createAsyncThunk('quiz/updateQuiz', async (data: any) => {
    const result = await SetDocument(database.quiz as IndexDbKeysType, data, data.uuid);
    return result;
});

export const DeleteQuiz = createAsyncThunk('quiz/deleteQuiz', async (uuid: string) => {
    await DeleteDocument(database.quiz, uuid);
    return uuid;
});