import { atom } from "jotai";

export type Todo = {
  id: number;
  title: string;
  done: boolean;
};

export const todosAtom = atom<Todo[]>([]);

// ADD
export const addTodoAtom = atom(null, (get, set, title: string) => {
  const todos = get(todosAtom);

  const newTodo: Todo = {
    id: Date.now(),
    title,
    done: false,
  };

  set(todosAtom, [...todos, newTodo]);
});

// EDIT
export const editTodoAtom = atom(
  null,
  (get, set, payload: { id: number; title: string }) => {
    const todos = get(todosAtom);

    set(
      todosAtom,
      todos.map(t =>
        t.id === payload.id ? { ...t, title: payload.title } : t
      )
    );
  }
);

// DELETE
export const deleteTodoAtom = atom(null, (get, set, id: number) => {
  const todos = get(todosAtom);
  set(todosAtom, todos.filter(t => t.id !== id));
});