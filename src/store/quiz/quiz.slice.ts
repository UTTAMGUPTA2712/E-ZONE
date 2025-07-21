import { createSlice } from '@reduxjs/toolkit';
import { AddQuiz, GetQuiz, UpdateQuiz, DeleteQuiz } from './quiz.api';

interface quizType {
    quizzes: Array<any>;
    loading: boolean;
    error: string | null;
}

const initialState: quizType = {
    quizzes: [],
    loading: false,
    error: null
};

export const quizSlice = createSlice({
    name: 'quiz',
    initialState,
    reducers: {
        clearQuizError: (state) => {
            state.error = null;
        },
    },
    extraReducers: (builder) => {
        builder.addCase(GetQuiz.pending, (state) => {
            state.loading = true;
        });
        builder.addCase(GetQuiz.fulfilled, (state, action) => {
            state.loading = false;
            state.quizzes = action.payload || [];
        });
        builder.addCase(GetQuiz.rejected, (state, action) => {
            state.loading = false;
            state.error = action.payload as string;
        });

        builder.addCase(AddQuiz.fulfilled, (state, action) => {
            state.quizzes.push(action.payload);
        });

        builder.addCase(UpdateQuiz.fulfilled, (state, action) => {
            const index = state.quizzes.findIndex((quiz) => quiz.uuid === action.payload.uuid);
            if (index !== -1) {
                state.quizzes[index] = action.payload;
            }
        });

        builder.addCase(DeleteQuiz.fulfilled, (state, action) => {
            state.quizzes = state.quizzes.filter((quiz) => quiz.uuid !== action.payload);
        });
    }
});

export const { clearQuizError } = quizSlice.actions;
export default quizSlice.reducer;