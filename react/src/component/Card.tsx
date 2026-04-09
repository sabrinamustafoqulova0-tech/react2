import React, { useState } from "react";
import { useEffect } from "react";
import { useTodoStore } from "../store/store";

const Card = () => {
  const [name, setName] = useState("");
  const [job, setJob] = useState(" ");
  const [open, setOpen] = useState(false);
  const [editId, setEditId] = useState<number | null>(null);
  const { todos, loading, fetchTodos, deletUser, addUser, editUser } =
    useTodoStore();

  useEffect(() => {
    fetchTodos();
  }, []);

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

        <form
          onSubmit={async (e) => {
            e.preventDefault();
            const newUser = {
              name: name,
              job: job,
              status: true,
            };
            if (editId) {
              await editUser(editId, newUser);
              setEditId(null);
            } else {
              await addUser(newUser);
            }

            setName("");
            setJob("");
          }}
          className="flex flex-col gap-3"
        >
          <input
            type="text"
            placeholder="Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="border p-2 rounded"
          />

          <input
            type="text"
            placeholder="Job"
            value={job}
            onChange={(e) => setJob(e.target.value)}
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
        {todos.map((e) => {
          return (
            <div className="border p-5 rounded-2xl w-[250px]" key={e.id}>
              <p>{e.name}</p>
              <p>{e.job}</p>
              <p className={`${e.status ? "text-green-500" : "text-red-500"}`}>
                {e.status ? "Active" : "Inactive"}
              </p>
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
                    setName(e.name);
                    setJob(e.job);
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
