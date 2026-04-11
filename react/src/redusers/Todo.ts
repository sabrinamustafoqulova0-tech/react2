import { createSlice } from "@reduxjs/toolkit";
import type { PayloadAction } from "@reduxjs/toolkit";

export interface IData {
  id: number;
  age: number;
  status: boolean;
}

export interface TodoState {
  reduxData: IData[];
  editUser:any
  addUser:any
}

const initialState: TodoState = {
  reduxData: [
    {
      id: 1,
      age: 13,
      status: true,
    },
    {
      id: 2,
      age: 14,
      status: false,
    },
    
  ],
  infoId:null
};

export const TodoSlice = createSlice({
  name: "counter",
  initialState,
   reducers: {
    deletTodo: (state, action) => {
      state.reduxData = state.reduxData.filter((e) => e.id != action.payload);
    },
    addUser: (state, action) => {
      state.reduxData.push(action.payload);
    },
    
    editUser: (state, action) => {
      state.reduxData = state.reduxData.map((e) =>
        e.id == action.payload.id ? action.payload : e,
      );
    },
    editStatus: (state, action) => {
      const todo = state.reduxData.find((e) => e.id == action.payload);
      if (todo) {
        todo.status = !todo.status;
      }
    },
    infoUser: (state, action) => {
      state.infoId = action.payload;
    },
  },
});

export const { deletTodo, addUser, editUser, editStatus, infoUser } =
  TodoSlice.actions;

export default TodoSlice.reducer;