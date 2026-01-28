import {configureStore} from '@reduxjs/toolkit'
import authSlice from "./authSlice";

export const index = configureStore({
    reducer: {
        auth: authSlice
    },
})
