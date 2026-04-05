import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { Transaction } from "../types";
import { transactions as mockData } from "../data/mockData";

type State = {
    list : Transaction[];
    filter: string;
}

const initialState: State = {
  list: mockData,
  filter: "",
};

const transactionSlice = createSlice({
    name: 'transactions',
    initialState,

    reducers : {
        addTransaction : (state, action: PayloadAction<Transaction>) => {
            state.list.push(action.payload)
        },

        setFilter : (state, action:PayloadAction<string>  ) =>{
            state.filter = action.payload
        }
    }
})

export const {addTransaction, setFilter} = transactionSlice.actions

export default transactionSlice.reducer