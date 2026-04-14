import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

import axios from "axios";

export interface IImage{
  id:number,
  imageName:string
}

export interface Todo{
  name:string,
  id:number,
  isCompleted:boolean,
  images:IImage[],
  description:string
}
interface TodoState {
  data: Todo[];
  loading: boolean;
  error: string | null;
}

const initialState: TodoState = {
  data: [],
  databyId: [],
  loading: false,
  error: null,
};

const Api="http://37.27.29.18:8001/api/to-dos"
const ApiStatus="http://37.27.29.18:8001/completed"
const ApiDeleteImg="http://37.27.29.18:8001/api/to-dos/images"

export const GetUser=createAsyncThunk("todo/GetData",
      async () => {
    try {
      const { data } = await axios.get(Api);
      return data;
    } 
    catch (error) {
    console.error(error);
    }
  }
    )
export const DeleteUser=createAsyncThunk("todo/DeleteUser",
      async (id,{dispatch}) => {
    try {
      await axios.delete(`${Api}?id=${id}`);
      dispatch(GetUser())
    } 
    catch (error) {
    console.error(error);
    }
  }
    )
    
export const AddUser=createAsyncThunk("todo/AddUser",
      async (newUser: FormData,{dispatch}) => {
    try {
      await axios.post(Api,newUser);
      dispatch(GetUser())
    } 
    catch (error) {
    console.error(error);
    }
  }
)


export const EditUser=createAsyncThunk("todo/EditUser",
      async (editedUser: FormData,{dispatch}) => {
    try {
      await axios.put(Api,editedUser);
      dispatch(GetUser())
    } 
    catch (error) {
    console.error(error);
    }
  }
)
export const EditStatus=createAsyncThunk("todo/EditStatus",
      async (id,{dispatch}) => {
    try {
      await axios.put(`${ApiStatus}?id=${id}`);
      dispatch(GetUser())
    } 
    catch (error) {
    console.error(error);
    }
  }
)
export const getTodoById = createAsyncThunk(
  "todos/getById",
  async (id) => {
    const { data } = await axios.get(`${Api}/${id}`);
    return data;
  }
);


export const DeleteImg=createAsyncThunk("todo/DeleteImg",
      async ({id,image},{dispatch}) => {
    try {
      await axios.delete(`${ApiDeleteImg}/${id}`,image);
      dispatch(GetUser())
    } 
    catch (error) {
    console.error(error);
    }
  }
    )

        
export const AddUImg=createAsyncThunk("todo/AddUser",
      async ({id, image}, {dispatch}) => {
    try {
      await axios.post(`${Api}/${id}/images`,image);
      dispatch(GetUser())
    } 
    catch (error) {
    console.error(error);
    }
  }
)


export const GetById=createAsyncThunk("todo/GetById",
      async (id) => {
    try {
      const { data } = await axios.get(`${Api}/${id}`);
      return data;
    } 
    catch (error) {
    console.error(error);
    }
  }
    )
    

const todoSlice = createSlice({
  name: "todos",
  initialState,
  reducers: {},

  extraReducers: (builder) => {
    builder .addCase(GetUser.pending, (state) => {
        state.loading = true;
      })
      .addCase(GetUser.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(GetUser.rejected, (state) => {
        state.loading = false;
        state.error = "Ошибка загрузки";
      }) .addCase(GetById.pending, (state) => {
        state.loading = true;
      })
      .addCase(GetById.fulfilled, (state, action) => {
        state.loading = false;
        state.databyId = action.payload;
      })
      .addCase(GetById.rejected, (state) => {
        state.loading = false;
        state.error = "Ошибка загрузки";
      })
  },
});

export default todoSlice.reducer;