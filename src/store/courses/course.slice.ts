import { createSlice } from '@reduxjs/toolkit';
import { AddCourse, GetCourse, UpdateCourse } from './course.api';

interface coursesType {
    courses: Array<any>;
}

const initialState: coursesType = {
    courses: []
};

export const coursesSlice = createSlice({
    name: 'courses',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder.addCase(GetCourse.fulfilled, (state, action) => {
            console.log('action: ', action);
            state.courses = action.payload || [];
        });

        builder.addCase(AddCourse.fulfilled, (state, action) => {
            state.courses.push(action.payload);
        });

        builder.addCase(UpdateCourse.fulfilled, (state, action) => {
            const index = state.courses.findIndex((course) => course.uuid === action.payload.uuid);
            state.courses[index] = action.payload;
        });
    }
});

export default coursesSlice.reducer;
