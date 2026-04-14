import React, { useState } from "react";
import { useParams } from "react-router-dom";

import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";

import {
  type Todo,
  type IImage,
  getTodoById,
  DeleteImg,
  AddUImg,
  GetById,
} from "./reduser/TodoSlice";
import type { AppDispatch, RootState } from "./store";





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
import { Input } from "./components/ui/input";
import { useNavigate } from "react-router-dom";
import { useFormik } from "formik";







const InfoTodo = () => {
  const [open, setOpen] = useState(false);
  const { id } = useParams();

  const { databyId, loading, error } = useSelector(
    (state: RootState) => state.todos,
  );
  const dispatch = useDispatch<AppDispatch>();

  useEffect(() => {
      dispatch(GetById(id));
  }, [id]);


  
const formik = useFormik({
    initialValues: {
      name: "",
      description: "",
      image: null as File | null,
    },
    onSubmit: (values, { resetForm }) => {

      let newUser = new FormData();
      if (values.image) {
        newUser.append("Images", values.image);
      }

      dispatch(AddUImg({id:id, image:newUser }))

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
              <div className="w-[200px] gap-5 p-4 border rounded-2xl">
                {databyId?.data?.images.map((img: IImage) => {
                  return (
                    <div>
                    <img
                      src={`http://37.27.29.18:8001/images/${img.imageName}`}
                    />
                    <button onClick={()=>dispatch(DeleteImg(img.id))}>Delete</button>
                    </div>
                  );
                })}
              </div>
           
    </>
  );
};

export default InfoTodo;
