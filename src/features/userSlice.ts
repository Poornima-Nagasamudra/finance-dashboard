import { createSlice } from "@reduxjs/toolkit";
import type { Role } from "../types";

const initialState : {role: Role} = {
    role: "viewer"
}

const userSlice = createSlice({
    name : "user",
    initialState,

    reducers : {
        setRole : (state, action) => {
            state.role = action.payload
        }
    }
})

export const {setRole} = userSlice.actions;

export default userSlice.reducer