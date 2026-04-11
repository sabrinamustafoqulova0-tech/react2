import { create } from "zustand";

export interface Todo {
  id: number;
  name: string;
  status: boolean;
  description: string;
}

interface TodoStore {
  todos: Todo[];
  infoId:any
}

export const useTodoStore = create<TodoStore>((set) => ({
  todos: [
    {
      id: 1,
      name: "Learn Zustand",
      description: "Practice sync state",
      status: false,
    },
    {
      id: 2,
      name: "Build App",
      description: "Use Formik and Tailwind",
      status: true,
    },
  ],
  filter: "all",
  setFilter: (value) => set({ filter: value }),

  search: "",
  setSearch: (value) => set({ search: value }),

  infoId: null,

  addUser: (newTodo) =>
    set((state) => ({
      todos: [...state.todos, { ...newTodo, id: Date.now() }],
    })),

  deletUser: (id) =>
    set((state) => ({
      todos: state.todos.filter((todo) => todo.id != id),
    })),

  editUser: (id, updatedTodo) =>
    set((state) => ({
      todos: state.todos.map((todo) =>
        todo.id == id ? { ...todo, ...updatedTodo } : todo,
      ),
    })),

  toggleStatus: (id) =>
    set((state) => ({
      todos: state.todos.map((todo) =>
        todo.id == id ? { ...todo, status: !todo.status } : todo,
      ),
    })),

  InfoUser: (id) =>
    set((state) => ({
      infoId: id,
    })),
}));
