import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'

export const authSlice = createSlice({
    name: 'auth',
    initialState: {
        isAuthenticated: false,
        user: null,
        authToken: null
    },
    reducers: {
        login: (state, action: PayloadAction<any>) => {
            state.isAuthenticated = true;
            const {user, authToken} = action.payload;
            state.user = user;
            state.authToken = authToken;
        },
    }
})

export const { login } = authSlice.actions

export default authSlice.reducer