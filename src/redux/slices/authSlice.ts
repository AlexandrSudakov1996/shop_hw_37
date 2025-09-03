import {createSlice, type PayloadAction} from "@reduxjs/toolkit";

type AuthUser = {
    email: string;
    avatarUrl?: string;
};

type AuthState = {
    authUser: AuthUser | null;
};

const initialState: AuthState = {
    authUser: null,
};

const authSlice = createSlice({
    name: "auth",
    initialState,
    reducers: {
        setAuthUser: (state, action: PayloadAction<AuthUser>) => {
            state.authUser = action.payload;
        },
        resetAuthUser: (state) => {
            state.authUser = null;
        },
    },
});

export const { setAuthUser, resetAuthUser } = authSlice.actions;
export const authReducer = authSlice.reducer;