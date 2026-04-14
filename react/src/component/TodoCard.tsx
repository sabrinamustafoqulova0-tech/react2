import React, { useState } from "react";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

import {GetUser, DeleteUser, AddUser, type Todo, type IImage,EditUser,EditStatus} from "../reduser/TodoSlice";
import type { AppDispatch, RootState } from "../store";
import { useFormik } from "formik";
import "../index.css";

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
import { FieldGroup } from "@/components/ui/field";
import { Input } from "../components/ui/input";
import { useNavigate } from "react-router-dom";



const TodoCard = () => {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [edit, setEdit] = useState(null);

  const { data, loading, error } = useSelector(
    (state: RootState) => state.todos,
  );
  const dispatch = useDispatch<AppDispatch>();
  useEffect(() => {
    dispatch(GetUser());
  }, []);

  const formik = useFormik({
    initialValues: {
      name: "",
      description: "",
      image: null as File | null,
    },
    onSubmit: (values, { resetForm }) => {
      if (edit){
        const editedUser={
          id:edit.id,
          name:values.name,
          description:values.description 
        }

        
        dispatch(EditUser(editedUser))
      }


      else{
      let newUser = new FormData();
      newUser.append("Name", values.name);
      newUser.append("Description", values.description);
      if (values.image) {
        newUser.append("Images", values.image);
      }
      dispatch(AddUser(newUser));
    }
      resetForm();
      setOpen(false);
      setEdit(null);
  }
  });

  if (loading) return <h1>Loading...</h1>;
  if (error) return <h1>Error...</h1>;
  return (
    <>
      <Dialog open={open} onOpenChange={setOpen}>
        <form id="add" onSubmit={formik.handleSubmit}>
          <DialogTrigger asChild>
            <Button
              onClick={() => formik.resetForm()}
              className="bg-green-500 ml-[100px] my-[50px] text-2xl  text-white px-[10px] rounded-[5px]"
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
              <input
                value={formik.values.name}
                onChange={formik.handleChange}
                className="border p-2"
                name="name"
                type="text"
                placeholder="Name..."
              />
              <input
                value={formik.values.description}
                onChange={formik.handleChange}
                className="border p-2"
                name="description"
                type="text"
                placeholder="Description..."
              />
              <input
                onChange={(e) => {
                  const file = e.currentTarget.files?.[0];
                  if (file) {
                    formik.setFieldValue("image", file);
                  }
                }}
                className="border p-2"
                name="image"
                type="file"
              />
            </FieldGroup>
            <DialogFooter>
              <DialogClose asChild>
                <Button variant="outline">Cancel</Button>
              </DialogClose>
              <Button form="add" type="submit">Save</Button>
            </DialogFooter>
          </DialogContent>
        </form>
      </Dialog>

      <div className="flex flex-wrap px-[100px] gap-6">
        {data?.data?.map((e: Todo) => (
          <div className="border p-6 rounded-2xl w-[300px]">
            <div>
              {e.images.map((img: IImage) => {
                return (
                  <img
                    src={`http://37.27.29.18:8001/images/${img.imageName}`}
                  />
                );
              })}
            </div>
            <p>{e.name}</p>
            <p>{e.description}</p>
            <p className={`${e.isCompleted ? "text-green-700" : "text-red-600"}`}>
              {e.isCompleted?"Active":"Inactive"}
            </p>
            <div className="flex gap-1 items-center">
              <Button
              className="bg-red-500 text-white"
              onClick={() => dispatch(DeleteUser(e.id))}
            >
              Delete
            </Button>
            <Button
              className="bg-green-500 text-white"
               onClick={() => {setOpen(true);formik.setValues(e);setEdit(e);}}
            >
              Edit
            </Button>
            <Button
             onClick={() => navigate(`/${e.id}`)}
              className="bg-black text-white"
              
            >
              Info
            </Button>

            <Input  onChange={()=>dispatch(EditStatus(e.id))} className="w-[15px]" type="checkbox" checked={e.isCompleted}></Input>
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

export default TodoCard 