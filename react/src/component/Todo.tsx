import React, { useEffect, useState } from "react";
import { useAtom } from "jotai";
import {
  deleteTodoAtom,
  loadableTodosAtom,
  type Todo,
  type Iimage,
  addUserAtom,
  editUserAtom,
  editComplitedAtom,
} from "../atoms/todo.atoms";
import { Button } from "@/components/ui/button";

import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Field, FieldGroup } from "@/components/ui/field";

import { useFormik } from "formik";
import { useNavigate } from "react-router-dom";

const Todo = () => {
  const [open,setOpen] = useState(false)
  const [edit,setEdit] = useState(null)
  const [todos] = useAtom(loadableTodosAtom);
  const [, deleteTodo] = useAtom(deleteTodoAtom);
  const [, addUser] = useAtom(addUserAtom);
  const [, editUser] = useAtom(editUserAtom);
  const [, editComplited] = useAtom(editComplitedAtom);
  const navigate=useNavigate()

  const formik = useFormik({
    initialValues: {
      name: "",
      description: "",
      isCompleted: false,
    },
    onSubmit: (values, { resetForm }) => {
      if(edit){
        const editedUser={
          id:edit.id,
          name:values.name,
          description:values.description 
        }
        editUser(editedUser)
      }
      else{
        let newUser = new FormData();
        newUser.append("Name", values.name);
        newUser.append("Description", values.description);
      if (values.image) {
        newUser.append("Images", values.image);
      }

      addUser(newUser)
      resetForm();
      setOpen(true);
    }
      }
  });

  

  if (todos.state == "loading") return <p>Loading...</p>;
  if (todos.state == "hasError") return <p>Error</p>;

  return (
    <>
      <h1 className="text-xl font-bold mb-4 text-center">Todo List</h1>

      <Dialog open={open} onOpenChange={setOpen}>
        <form id="add" onSubmit={formik.handleSubmit} >
          <DialogTrigger asChild>
            <Button
              className="bg-green-600 text-white ml-[100px] my-[20px]"
              variant="outline"
            >
              Add
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-sm">
            <DialogHeader>
              <DialogTitle>Edit profile</DialogTitle>
              <DialogDescription>
                Make changes to your profile here. Click save when you&apos;re
                done.
              </DialogDescription>
            </DialogHeader>
            <FieldGroup>
              <Field>
                <input
                  type="text"
                  name="name"
                  placeholder="Name..."
                  value={formik.values.name}
                  onChange={formik.handleChange}
                  className="border p-2 w-full mb-3"
                />
                <input
                  type="text"
                  name="description"
                  placeholder="Description..."
                  value={formik.values.description}
                  onChange={formik.handleChange}
                  className="border p-2 w-full mb-3"
                />
                <input
                  type="file"
                  name="image"
                  onChange={(e) => {
                    const file = e.currentTarget.files?.[0];
                    if (file) {
                      formik.setFieldValue("image", file);
                    }
                  }}
                  className="border p-2 w-full mb-3"
                />
              </Field>
            </FieldGroup>
            <DialogFooter>
              <DialogClose asChild>
                <Button variant="outline">Cancel</Button>
              </DialogClose>
              <Button form="add" type="submit">
                Save
              </Button>
            </DialogFooter>
          </DialogContent>
        </form>
      </Dialog>

      <div className="flex flex-wrap px-[100px] gap-4">
        {todos?.data?.map((e: Todo) => (
          <div className="border p-3 mb-2 rounded-lg w-[300px]">
             <div>
              {e.images.map((img: Iimage) => {
                return (
                  <img
                    src={`http://37.27.29.18:8001/images/${img.imageName}`}
                  />
                );
              })}
            </div>
            <h2>{e.name}</h2>
            <h2>{e.description}</h2>
            <p className={e.isCompleted ? "text-green-400" : "text-red-400"}>
              {e.isCompleted ? "✅ Active" : "❌ Inactive"}
            </p>
            <div className="flex gap-2 mt-3">
              <Button
                onClick={() => deleteTodo(e.id)}
                className="bg-red-500 text-white"
              >
                Delete
              </Button>
              <Button onClick={()=>{setOpen(true),formik.setValues(e);setEdit(e);}} 
              className="bg-blue-500 text-white">
                Edit
                </Button>
              <Button 
              onClick={() => navigate(`/todo/${e.id}`)}
              className="bg-black text-white">
                Info
                </Button>
              <input onChange={()=>editComplited(e.id)} type="checkbox" checked={e.isCompleted} />
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

export default Todo;
