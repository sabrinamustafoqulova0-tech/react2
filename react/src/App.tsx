import React, { useState } from "react";
import { useTodoStore, type Todo } from "./store/store";
import { useFormik } from "formik";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";

const App = () => {
  const [open, setOpen] = useState(false);
  const [editId, setEditId] = useState<number | null>(null);
  
  const { todos, deletUser, addUser, editUser, toggleStatus } = useTodoStore();

  const formik = useFormik({
    initialValues: {
      name: "",
      description: "",
    },
    onSubmit: (values) => {
      if (editId !== null) {
        editUser(editId, {
          name: values.name,
          description: values.description
        });
      } else {
        addUser({
          name: values.name,
          description: values.description,
          status: false
        });
      }
      setOpen(false);
      formik.resetForm();
      setEditId(null);
    },
  });

  const handleEdit = (todo: Todo) => {
    setEditId(todo.id);
    formik.setValues({
      name: todo.name,
      description: todo.description
    });
    setOpen(true);
  };

  return (
    <div className="p-10">
      
      <Dialog open={open} onOpenChange={setOpen}>
  <DialogTrigger asChild>
    <Button
      onClick={() => {
        setEditId(null);
        formik.resetForm();
      }}
      className="bg-green-500 hover:bg-green-600 text-white ml-[80px] my-[20px]"
    >
      Add User
    </Button>
  </DialogTrigger>

  <DialogContent className="sm:max-w-[425px]">
    <DialogHeader>
      <DialogTitle>
        {editId ? "Edit User Profile" : "Add New User"}
      </DialogTitle>
    </DialogHeader>
    <form id="user-form" onSubmit={formik.handleSubmit} className="space-y-4 py-4">
      <div className="space-y-2">
        <Input
          type="text"
          name="name"
          placeholder="Enter name"
          value={formik.values.name}
          onChange={formik.handleChange}
        />
      </div>
      <div className="space-y-2">
        <Input
          type="text"
          name="description"
          placeholder="Enter description"
          value={formik.values.description}
          onChange={formik.handleChange}
        />
      </div>
    </form>

    <DialogFooter className="flex gap-2">
      <DialogClose asChild>
        <Button variant="outline" type="button">
          Cancel
        </Button>
      </DialogClose>
      
      <Button 
        type="submit" 
        form="user-form" 
        className="bg-green-500 hover:bg-green-600 text-white"
      >
        {editId ? "Update" : "Save"}
      </Button>
    </DialogFooter>
  </DialogContent>
</Dialog>
     

      <div className="flex flex-wrap gap-6">
        {todos.map((todo) => (
          <div className="border p-5 rounded-2xl w-[250px] shadow-sm" key={todo.id}>
            <h3 className="font-bold">{todo.name}</h3>
            <p className="text-gray-600">{todo.description}</p>
            
            <div className="flex items-center gap-2 my-2">
              <input 
                type="checkbox" 
                checked={todo.status} 
                onChange={() => toggleStatus(todo.id)} 
              />
              <span className={todo.status ? "text-green-500" : "text-red-500"}>
                {todo.status ? "Active" : "Inactive"}
              </span>
            </div>

            <div className="flex gap-2 mt-4">
              <button onClick={() => deletUser(todo.id)} className="bg-red-500 text-white px-3 py-1 rounded text-sm">Delete</button>
              <button onClick={() => handleEdit(todo)} className="bg-blue-500 text-white px-3 py-1 rounded text-sm">Edit</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default App;