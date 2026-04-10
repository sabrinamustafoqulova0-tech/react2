import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addUser, deletTodo, editStatus, editUser, infoUser, setSearchQuery, setFilterStatus} from "./redusers/Todo";
import type { RootState } from "./store/store";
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

const App = () => {
  const [open, setOpen] = useState(false);
  const [info, setInfo] = useState(false);
  const [edit, setEdit] = useState(null);
  const { data, infoId, searchQuery, filterStatus } = useSelector((store: RootState) => store.todo);
  const dispatch = useDispatch();

  const filteredData = data.filter((item) => {
    const matchesSearch = item.name.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = 
      filterStatus == "all" ? true :
      filterStatus == "active" ? item.status == true :
      item.status == false;

    return matchesSearch && matchesStatus;
  });
  const infoE = data.find((user) => user.id == infoId);
  const formik = useFormik({
    initialValues: {
      name: "",
      status: false,
    },
    onSubmit: (values, { resetForm }) => {
      if (edit) {
        dispatch(editUser({ ...edit, name: values.name }));
      } else {
        const newUser = {
          id: Date.now(),
          name: values.name,
          status: false,
        };
        dispatch(addUser(newUser));
      }

      resetForm();
      setEdit(null);
      setOpen(false);
    },
  });

  return (
    <>
    <input 
    className="border p-[5px] rounded-[10px] mx-[100px]"
        value={searchQuery}
        onChange={(e) => dispatch(setSearchQuery(e.target.value))}
        placeholder="Search..."
      />

      <select 
        value={filterStatus}
        onChange={(e) => dispatch(setFilterStatus(e.target.value))}
      >
        <option value="all">All</option>
        <option value="active">Active</option>
        <option value="inactive">Inactive</option>
      </select>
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
          <DialogHeader>
            <DialogTitle>Add Todo</DialogTitle>
          </DialogHeader>

          <form id="add" onSubmit={formik.handleSubmit}>
            <input
              type="text"
              name="name"
              placeholder="Name"
              value={formik.values.name}
              onChange={formik.handleChange}
              className="border p-2 w-full mb-3"
            />
          </form>
          <DialogFooter>
            <DialogClose asChild>
              <Button variant="outline">Cancel</Button>
            </DialogClose>

            <Button form="add" type="submit">
              Save
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      <div className="flex mx-[100px] gap-5">
        {filteredData.map((e: any) => (
          <div key={e.id} className="p-3 border w-[300px]">
            <p>{e.name}</p>
            <p className={`${e.status ? "text-green-700" : "text-red-700"}`}>
              {e.status ? "Active" : "Inactive"}
            </p>

            <div className="flex gap-2">
              <Button
                className="bg-red-600 text-white"
                onClick={() => dispatch(deletTodo(e.id))}
              >
                Delete
              </Button>
              <Button
                className="bg-blue-600 text-white"
                onClick={() => {
                  setOpen(true);
                  formik.setValues(e);
                  setEdit(e);
                }}
              >
                Edit
              </Button>
              <Button
                onClick={() => {
                  dispatch(infoUser(e.id));
                  setInfo(true);
                }}
                className="bg-black text-white"
              >
                Info
              </Button>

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

              <input
                onChange={() => dispatch(editStatus(e.id))}
                checked={e.status}
                type="checkbox"
              />
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

export default App;
