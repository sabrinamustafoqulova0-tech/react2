import React, { useContext, useState } from "react";
import { useFormik } from "formik";

import { Context } from './App'


import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Field } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

let data = [
  {
    id: 1,
    name: "Zamira",
    age: 46,
    job: "Ecanamist",
    status: false,
    number: "+992 98-796-22-99",
  },
  {
    id: 2,
    name: "Fotima",
    age: 14,
    job: "Ecanamist",
    status: true,
    number: "+992 98-796-22-99",
  },
  {
    id: 9,
    name: "Zamira",
    age: 46,
    job: "Ecanamist",
    status: true,
    number: "+992 98-796-22-99",
  },
  {
    id: 3,
    name: "Zarina",
    age: 15,
    job: "Ecanamist",
    status: true,
    number: "+992 98-796-22-99",
  },
  {
    id: 4,
    name: "Madina",
    age: 16,
    job: "Ecanamist",
    status: true,
    number: "+992 98-796-22-99",
  },
  {
    id: 5,
    name: "Zuhro",
    age: 46,
    job: "Ecanamist",
    status: true,
    number: "+992 98-796-22-99",
  }
];
type FormValues = {
  name: string;
  age: string;
  job: string;
  number: string;
  status: boolean;
};

const CardTodo = () => {
    const countState=useContext(Context)
  const [users, setUsers] = useState(data);
  const [open, setOpen] = useState(false); 
  const [editingUser, setEditingUser] = useState(null);

  
  const formik = useFormik({
  initialValues: {  
    name: "",
    age: "",
    job: "",
    status: false,
    number: "",
  },
   validate: (values: FormValues) => {
  const errors: Partial<FormValues> = {};

    if (!values.name) {
      errors.name = "Введите имя";
    }

    if (!values.age) {
      errors.age = "Введите возраст";
    } else if (isNaN(values.age)) {
      errors.age = "Возраст должен быть числом";
    }

    if (!values.job) {
      errors.job = "Введите работу";
    }

    if (!values.number) {
      errors.number = "Введите номер";
    }

    return errors;
  },
  onSubmit: (values, { resetForm }) => {
    if (editingUser) {
      setUsers(users.map(e => e.id == editingUser.id ? {...e, ...values, age: Number(values.age)} : e));
      setEditingUser(null); 
    } else {
      const newUser = {
        id: users.length + 1,
        ...values,
        age: Number(values.age),
      };
      setUsers([...users, newUser]);
    }
    resetForm();
    setOpen(false);
  },
});

  return (
    <>
      {countState}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger asChild>
          <Button className="bg-green-700 text-white ml-[47%] mt-[50px]">
            Add User
          </Button>
        </DialogTrigger>

        <DialogContent className="sm:max-w-sm bg-white">
          <form onSubmit={formik.handleSubmit}>
            <DialogHeader>
              <DialogTitle>Add new user</DialogTitle>
            </DialogHeader>

            <Field>
              <Label htmlFor="name">Name</Label>
              <Input
                id="name"
                name="name"
                value={formik.values.name}
                onChange={formik.handleChange}
              />
              {formik.touched.name &&  formik.errors.name && <p className="text-red-500">{formik.errors.name}</p>}
            </Field>

            <Field>
              <Label htmlFor="age">Age</Label>
              <Input
                id="age"
                name="age"
                value={formik.values.age}
                onChange={formik.handleChange}
                
              />
              {formik.touched.age &&  formik.errors.age && <p className="text-red-500">{formik.errors.age}</p>}
            </Field>

            <Field>
              <Label htmlFor="job">Job</Label>
              <Input
                id="job"
                name="job"
                value={formik.values.job}
                onChange={formik.handleChange}
              />
              {formik.touched.job &&  formik.errors.job && <p className="text-red-500">{formik.errors.job}</p>}
            </Field>

            <Field>
              <Label htmlFor="number">Phone</Label>
              <Input
                id="number"
                name="number"
                value={formik.values.number}
                onChange={formik.handleChange}
              />
              {formik.touched.number &&  formik.errors.number && <p className="text-red-500">{formik.errors.number}</p>}
            </Field>

            <DialogFooter>
              <DialogClose asChild>
                <Button className="bg-red-600 text-white" variant="outline">Cancel</Button>
              </DialogClose>
              <Button className="bg-green-600 text-white" type="submit">Add User</Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>


     
      <div className="flex flex-wrap gap-8 mx-[100px] justify-between my-[50px]">
        {users.map((e) => (
          <Card key={e.id} className="relative mx-auto w-full max-w-sm pt-0">
            <div className="absolute inset-0 z-30 aspect-video bg-black/35" />
            <img
              src="https://avatar.vercel.sh/shadcn1"
              alt="Event cover"
              className="relative z-20 aspect-video w-full object-cover brightness-60 grayscale dark:brightness-40"
            />
            <CardHeader>
              <CardAction>
                <Badge
                  className={`${
                    e.status ? "text-green-600 bg-green-200" : "text-red-600 bg-red-200"
                  }`}
                  variant="secondary"
                >
                  {e.status ? "Active" : "Inactive"}
                </Badge>
              </CardAction>
              <CardTitle>{e.name}</CardTitle>
              <CardDescription>{e.age}</CardDescription>
              <CardDescription>{e.job}</CardDescription>
            </CardHeader>
            <CardFooter className="flex px-[20px] justify-center gap-4">
              <Button
                className="bg-red-600 text-white"
                onClick={() => setUsers(users.filter((u) => u.id !== e.id))}
              >
                Delete
              </Button>
              <Button onClick={() => {(e); 
                formik.setValues({  
                  name: e.name,
                  age: e.age,
                  job: e.job,
                  status: e.status,
                  number: e.number});
                setOpen(true); }}
                 className="bg-blue-600 text-white">Edit</Button>
              <Button className="bg-black text-white">Info</Button>
            </CardFooter>
          </Card>
        ))}
      </div>
    </>
  );
};

export default CardTodo;