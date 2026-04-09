import { useState } from "react";
import { create } from "zustand";
import axios from "axios";

const Api = "http://localhost:3001/data";

interface Todo {
  id: number;
  name: string;
  status: boolean;
  job: string;
  editUser: (id: number, updatedUser: Omit<Todo, "id">) => Promise<void>;
}

interface TodoStore {
  todos: Todo[];
  loading: boolean;
  error: string | null;

  fetchTodos: () => Promise<void>;
}

export const useTodoStore = create<TodoStore>((set, get) => ({
  todos: [],
  loading: false,
  error: null,

  fetchTodos: async () => {
    set({ loading: true, error: null });

    try {
      const res = await axios.get<Todo[]>(Api);

      set({
        todos: res.data,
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
      await axios.delete(`${Api}/${id}`);
    } catch (error) {
      console.error(error);
    }
  },

  addUser: async (newUser) => {
    try {
      const res = await axios.post(Api, newUser);

      set((state) => ({
        todos: [...state.todos, res.data],
      }));
    } catch (error) {
      console.error(error);
    }
  },editUser: async (id: number, updatedUser: Omit<Todo, "id">) => {
  try {
    const res = await axios.put(`${Api}/${id}`, updatedUser);

    set((state) => ({
      todos: state.todos.map((e) =>
        e.id === id ? res.data : e
      ),
    }));
  } catch (error) {
    console.error(error);
  }
},
}));
