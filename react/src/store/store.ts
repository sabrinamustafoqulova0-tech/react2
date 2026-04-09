import { useState } from "react";
import { create } from "zustand";
import axios from "axios";

const Api = "http://37.27.29.18:8001/api/to-dos";

export interface IImage {
  id: number;
  imageName: string;
}

export interface Todo {
  id: number;
  name: string;
  isCompleted: boolean;
  description: string;
  images: IImage[];
  editUser: (id: number, updatedUser: Omit<Todo, "id">) => Promise<void>;
}

export interface TodoStore {
  todos: Todo[];
  loading: boolean;
  error: string | null;
}

export const useTodoStore = create<TodoStore>((set, get) => ({
  todos: [],
  loading: false,
  error: null,

  GetUser: async () => {
    set({ loading: true, error: null });

    try {
      const { data } = await axios.get<Todo[]>(Api);

      set({
        todos: data.data,
        loading: false,
      });
    } catch (err: any) {
      set({
        error: err.message,
        loading: false,
      });
    }
  },

  deletUser: async (id: number) => {
    try {
      await axios.delete(`${Api}?id=${id}`);
      get().GetUser();
    } catch (error) {
      console.error(error);
    }
  },

  addUser: async (newUser) => {
    try {
      await axios.post(Api, newUser);
      get().GetUser();
    } catch (error) {
      console.error(error);
    }
  },
  editUser: async (id: number, editedUser: any) => {
    try {
      await axios.put(`${Api}?id=${id}`, editedUser);
      get().GetUser();
    } catch (error) {
      console.error(error);
    }
  },
}));
