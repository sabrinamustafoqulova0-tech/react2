import React, { useState } from "react";
import { useEffect } from "react";
import { useTodoStore, type Todo } from "../store/store";
import { useFormik } from "formik";

const Card = () => {
  const [open, setOpen] = useState(false);
  const { todos, loading, GetUser, deletUser, addUser, editUser } =
    useTodoStore();
  const [editId, setEditId] = useState(null);
  useEffect(() => {
    GetUser();
  }, []);

  const formik = useFormik({
    initialValues: {
      name: "",
      description: "",
      image: null as File | null,
    },

     onSubmit: async (values) => {
    if (editId) {
    await editUser(editId, {
      Id: editId,
      Name: values.name,
      Description: values.description,
      IsCompleted: true,
    });
  }
   else {
    const formData = new FormData();
    formData.append("Name", values.name);
    formData.append("Description", values.description);
    if (values.image) {
      formData.append("Images", values.image);
    }
    await addUser(formData);
  }

  setOpen(false);
  formik.resetForm();
  setEditId(null);
},
  });

  if (loading) return <h2>Loading...</h2>;
  return (
    <>
      <button
        onClick={() => setOpen(true)}
        className="ml-[80px] my-[20px] bg-green-500 text-white px-2 rounded-[5px]"
      >
        Add
      </button>
      <dialog open={open} className="p-6 rounded-xl m-auto border">
        <h2 className="text-xl mb-4">Add User</h2>

        <form onSubmit={formik.handleSubmit}>
          <input
            type="text"
            placeholder="Name"
            name="name"
            value={formik.values.name}
            onChange={formik.handleChange}
            className="border p-2 rounded"
          />

          <input
            type="text"
            placeholder="Description..."
            name="description"
            value={formik.values.description}
            onChange={formik.handleChange}
            className="border p-2 rounded"
          />

          <input
            type="file"
            name="image"
            onChange={(event) => {
              if (event.currentTarget.files) {
                formik.setFieldValue("image", event.currentTarget.files[0]);
              }
            }}
            className="border p-2 rounded"
          />

          <div className="flex justify-between mt-3">
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="bg-red-600 text-white px-3 py-1 rounded"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="bg-green-500 text-white px-3 py-1 rounded"
            >
              Save
            </button>
          </div>
        </form>
      </dialog>

      <div className="flex flex-wrap px-[80px] gap-6 justify-between">
        {todos.map((e: Todo) => {
          return (
            <div className="border p-5 rounded-2xl w-[250px]" key={e.id}>
              <p>{e.name}</p>
              <p>{e.description}</p>
              <p
                className={`${e.isCompleted ? "text-green-500" : "text-red-500"}`}
              >
                {e.isCompleted ? "Active" : "Inactive"}
              </p>
              <div>
                {e.images?.map((img) => {
                  return (
                    <img
                      src={`http://37.27.29.18:8001/images/${img.imageName}`}
                      alt=""
                    />
                  );
                })}
              </div>
              <div className="flex gap-2">
                <button
                  className="bg-red-500 text-white px-2 rounded-[5px]"
                  onClick={() => deletUser(e.id)}
                >
                  Delete
                </button>
                <button
                  className="bg-blue-500 text-white px-2 rounded-[5px]"
                  onClick={() => {
                    setOpen(true);
                    setEditId(e.id);

                    formik.setValues({
                      name: e.name,
                      description: e.description,
                      image: null,
                    });
                  }}
                >
                  Edit
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </>
  );
};

export default Card;
