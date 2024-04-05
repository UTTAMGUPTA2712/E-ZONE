import { createSlice } from '@reduxjs/toolkit';
import { AddRegister, GetRegister, UpdateRegister } from './register.api';

interface registerType {
    register: Array<any>;
}

const initialState: registerType = {
    register: []
};

export const registerSlice = createSlice({
    name: 'register',
    initialState,
    reducers: {},
    extraReducers: (builder) => {
        builder.addCase(GetRegister.fulfilled, (state, action) => {
            state.register = action.payload || [];
        });

        builder.addCase(AddRegister.fulfilled, (state, action) => {
            state.register.push(action.payload);
        });

        builder.addCase(UpdateRegister.fulfilled, (state, action) => {
            const index = state.register.findIndex((Register) => Register.uuid === action.payload.uuid);
            state.register[index] = action.payload;
        });
    }
});

export default registerSlice.reducer;
