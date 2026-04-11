import React, { useState } from 'react'
import { useTodoStore } from './Zustand'
import { useDispatch, useSelector } from "react-redux";
import type { RootState } from './store/store';
import { Button } from "@/components/ui/button"
import { useFormik } from "formik";

import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"


import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { addUser, deletTodo, editUser, infoUser} from './redusers/Todo';


const App = () => {
  const {zustandData,addUserz,deletUser,editUserz,toggleStatus,infoId, InfoUserz}=useTodoStore((state)=>state)
  const  {reduxData}  = useSelector((store: RootState) => store.todo);
  const dispatch = useDispatch();

  
  const [edit, setEdit] = useState(null);
  const [open, setOpen] = useState(false);
  const [info, setInfo] = useState(false);

  
  const allUser=zustandData.map((z)=>{
    let obj ={...reduxData.find((r)=>r.id==z.id),...z}
   return obj
    
  })
    const formik = useFormik({
    initialValues: {
      name: "",
      description:"",
      age:"",
      status: false,
    },
    onSubmit: (values, { resetForm }) => {
      if (edit) {
        
        dispatch(editUser({ id:edit.id, age:values.age,status:values.status }));
        editUserz( {id:edit.id,
          name: values.name,
          description: values.description,

        });
      } 
      else {
        const newUser = {
          id: Date.now(),
          name: values.name,
          description: values.description,
          age: values.age,
          status: false,
        };
        const newUserz = {
          id: Date.now(),
          name: values.name,
          description: values.description,
          status: false,
        };

        dispatch(addUser(newUser));
        addUserz(newUserz)

      }

      resetForm();
      setEdit(null);
      setOpen(false);
    },
    
  });
  
  const infoE = allUser.find((user) => user.id == infoId);

  
  
  return (
    <>
     <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger asChild>
          <Button
            onClick={() => {
              setEdit(null);
              formik.resetForm();
              setOpen(true);
            }}
            className="bg-green-500 text-[20px] text-white ml-[100px] my-[30px]"
            variant="outline"
          >
            Add User
          </Button>
        </DialogTrigger>

        <DialogContent className="sm:max-w-sm">
          <form id="add" onSubmit={formik.handleSubmit}>
          <DialogHeader>
            <DialogTitle>Add Todo</DialogTitle>
          </DialogHeader>

            <input
              type="text"
              name="name"
              placeholder="Name"
              value={formik.values.name}
              onChange={formik.handleChange}
              className="border p-2 w-full mb-3"
            />
            <input
              type="text"
              name="description"
              placeholder="Description"
              value={formik.values.description}
              onChange={formik.handleChange}
              className="border p-2 w-full mb-3"
            />
            <input
              type="text"
              name="age"
              placeholder="Age"
              value={formik.values.age}
              onChange={formik.handleChange}
              className="border p-2 w-full mb-3"
            />
            <Button form="add" type="submit">
              Save
            </Button>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>

          </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>


      <Table className='w-[90%] border m-auto'>
      <TableHeader>
        <TableRow>
          <TableHead className='border'>Name</TableHead>
          <TableHead className='border'>Age</TableHead>
          <TableHead className='border'>Description</TableHead>
          <TableHead className='border'>Status</TableHead>
          <TableHead className='border'>Amount</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>

        
        
        {
         allUser.map((e)=>{
          return(
            <>
            <tr>
              <td className='p-3 border'>{e.name}</td>
              <td className='p-3 border'>{e.age}</td>
              <td className='p-3 border'>{e.description}</td>
              <td className='p-3 border'><p className={`${e.status?"text-green-500":"text-red-500"}`}>{e.status?"Active":"Inactive"}</p></td>
              <td className='p-3 border'>
                <div className='flex gap-2'>
                <Button 
                onClick={() =>{
                  dispatch(deletTodo(e.id)),
                  deletUser(e.id)
                }}
               
                className='bg-red-600 text-white' >
                  Delete
                  </Button>
                <Button 
                onClick={() => {
                  setOpen(true);
                  formik.setValues(e);
                  setEdit(e);
                }}
                className='bg-blue-600 text-white' >
                  Edit
                  </Button>
                <Button 
                
                onClick={() => {
                  InfoUserz(e.id)
                  dispatch(infoUser(e.id));
                  setInfo(true);
                }}
                className='bg-black text-white' >
                  Info
                  </Button>
                <input 
                onChange={() =>{ toggleStatus(e.id),formik.handleChange}}
                 type="checkbox" checked={e.status} />
                </div>
              </td>
            </tr>
            <Dialog open={info} onOpenChange={setInfo}>
                <DialogContent className="bg-white">
                  <DialogHeader>
                    <DialogTitle>User Info</DialogTitle>
                    {infoE && (
                      <div className="mt-4 p-4 border rounded">
                        <p>
                          <strong>ID:</strong> {infoE.id}
                        </p>
                        <p>
                          <strong>Name:</strong> {infoE.name}
                        </p>
                        <p
                          className={`${e.status ? "text-green-700" : "text-red-700"}`}
                        >
                          <strong className="text-black">Status:</strong>{" "}
                          {infoE.status ? "Active" : "Inactive"}
                        </p>
                      </div>
                    )}
                  </DialogHeader>
                </DialogContent>
              </Dialog>
            </>
          )
         }) 
        }
      </TableBody>
    </Table>
    </>
  )
}

export default App
