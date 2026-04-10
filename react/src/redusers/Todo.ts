import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";

export interface IData {
  id: number;
  name: string;
  status: boolean;
}

export interface TodoState {
  value: number;
  data: IData[];
  infoId: number | null;
  searchQuery: string;
  filterStatus: string;
}

const initialState: TodoState = {
  value: 0,
  data: [
    {
      id: 1,
      name: "Fotima",
      status: true,
    },
    {
      id: 2,
      name: "Madina",
      status: false,
    },
  ],
  infoId: null,
  searchQuery: "",  
  filterStatus: "all",
};

export const TodoSlice = createSlice({
  name: "counter",
  initialState,
  reducers: {
    deletTodo: (state, action) => {
      state.data = state.data.filter((e) => e.id != action.payload);
    },
    addUser: (state, action) => {
      state.data.push(action.payload);
    },
    editUser: (state, action) => {
      state.data = state.data.map((e) =>
        e.id == action.payload.id ? action.payload : e,
      );
    },
    editStatus: (state, action) => {
      const todo = state.data.find((e) => e.id == action.payload);
      if (todo) {
        todo.status = !todo.status;
      }
    },
    infoUser: (state, action) => {
      state.infoId = action.payload;
    },
    setSearchQuery: (state, action: PayloadAction<string>) => {
      state.searchQuery = action.payload;
    },
    setFilterStatus: (state, action: PayloadAction<string>) => {
      state.filterStatus = action.payload;
    },
  },
});

export const { deletTodo, addUser, editUser, editStatus, infoUser, setSearchQuery, setFilterStatus  } =
  TodoSlice.actions;

export default TodoSlice.reducer;
