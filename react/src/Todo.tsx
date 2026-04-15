import { useState } from "react";
import { useAtom } from "jotai";
import { Formik, Form, Field } from "formik";

import {
  todosAtom,
  addTodoAtom,
  editTodoAtom,
  deleteTodoAtom,
  type Todo,
} from "./atoms/todo";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function Todo() {
  const [todos] = useAtom(todosAtom);
  const [, addTodo] = useAtom(addTodoAtom);
  const [, editTodo] = useAtom(editTodoAtom);
  const [, deleteTodo] = useAtom(deleteTodoAtom);

  const [openAdd, setOpenAdd] = useState(false);
  const [editItem, setEditItem] = useState<Todo | null>(null);

  return (
    <div className="max-w-xl mx-auto mt-10 p-6 rounded-2xl shadow-lg bg-white">
      <h1 className="text-2xl font-bold mb-6 text-center">
        ✨ Todo App
      </h1>

      <Dialog open={openAdd} onOpenChange={setOpenAdd}>
        <DialogTrigger asChild>
          <Button className="w-full mb-4">➕ Add Todo</Button>
        </DialogTrigger>

        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add Todo</DialogTitle>
          </DialogHeader>

          <Formik
            initialValues={{ title: "" }}
            onSubmit={(values, { resetForm }) => {
              addTodo(values.title);
              resetForm();
              setOpenAdd(false);
            }}
          >
            {() => (
              <Form className="space-y-4">
                <Field
                  name="title"
                  as={Input}
                  placeholder="Enter todo..."
                />

                <Button type="submit" className="w-full">
                  Save
                </Button>
              </Form>
            )}
          </Formik>
        </DialogContent>
      </Dialog>

      {/* ===== LIST ===== */}
      <div className="space-y-3">
        {todos.map(todo => (
          <div
            key={todo.id}
            className="flex items-center justify-between p-3 rounded-xl border shadow-sm"
          >
            <span className={todo.done ? "line-through text-gray-400" : ""}>
              {todo.title}
            </span>

            <div className="flex gap-2">
              {/* EDIT */}
              <Dialog
                open={editItem?.id === todo.id}
                onOpenChange={(open) => {
                  if (!open) setEditItem(null);
                }}
              >
                <DialogTrigger asChild>
                  <Button
                    variant="outline"
                    onClick={() => setEditItem(todo)}
                  >
                    ✏️
                  </Button>
                </DialogTrigger>

                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Edit Todo</DialogTitle>
                  </DialogHeader>

                  <Formik
                    enableReinitialize
                    initialValues={{ title: editItem?.title || "" }}
                    onSubmit={(values) => {
                      if (!editItem) return;

                      editTodo({
                        id: editItem.id,
                        title: values.title,
                      });

                      setEditItem(null);
                    }}
                  >
                    {() => (
                      <Form className="space-y-4">
                        <Field
                          name="title"
                          as={Input}
                          placeholder="Edit todo..."
                        />

                        <Button type="submit" className="w-full">
                          Update
                        </Button>
                      </Form>
                    )}
                  </Formik>
                </DialogContent>
              </Dialog>

              {/* DELETE */}
              <Button
                variant="destructive"
                onClick={() => deleteTodo(todo.id)}
              >
                🗑
              </Button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}