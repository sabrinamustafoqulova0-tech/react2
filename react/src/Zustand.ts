import { create } from "zustand";

export interface Todo {
  id: number;
  name: string;
  status: boolean;
  description: string;
}

interface TodoStore {
  zustandData: Todo[];
}

export const useTodoStore = create<TodoStore>((set) => ({
  zustandData: [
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
  
  infoId: null,
  
  deletUser: (id) =>
    set((state) => ({
      zustandData: state.zustandData.filter((todo) => todo.id != id),
    })),
   addUserz: (newTodo:any) =>
    set((state) => ({
      zustandData: [...state.zustandData, { ...newTodo, id: Date.now() }],
    })),
    
  editUserz: ( updatedTodo) =>
    set((state) => ({
      zustandData: state.zustandData.map((todo) => todo.id == updatedTodo.id ? { ...todo, ...updatedTodo } : todo,
      ),
    })),
    
  toggleStatus: (id) =>
    set((state) => ({
      zustandData: state.zustandData.map((todo) =>
        todo.id == id ? { ...todo, status: !todo.status } : todo,
      ),
    })),
  InfoUserz: (id) =>
    set((state) => ({
      infoId: id,
    })),
    



}));