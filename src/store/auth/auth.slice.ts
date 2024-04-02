import { createSlice } from '@reduxjs/toolkit';

interface authType {
    user: any;
}

const initialState: authType = {
    user: null
};

export const authSlice = createSlice({
    name: 'auth',
    initialState,
    reducers: {
        logUser: (state, action) => {
            state.user = action.payload;
        },
        logout: () => initialState
    }
});

export const { logUser, logout } = authSlice.actions;
export default authSlice.reducer;
