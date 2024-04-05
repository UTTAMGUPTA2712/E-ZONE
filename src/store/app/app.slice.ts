import { createSlice } from '@reduxjs/toolkit';

interface appType {
    cardType: 'card' | 'list';
}

const initialState: appType = {
    cardType: 'card'
};

export const appSlice = createSlice({
    name: 'app',
    initialState,
    reducers: {
        setCardType: (state, action) => {
            state.cardType = action.payload;
        },
    },
});

export const { setCardType } = appSlice.actions;
export default appSlice.reducer;
