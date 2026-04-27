import { useForm } from "react-hook-form";
import { useState } from "react";

export default function App() {
  const { register, handleSubmit, reset, setValue } = useForm();
  const [items, setItems] = useState<any[]>([]);
  const [editIndex, setEditIndex] = useState<number | null>(null);

  const onSubmit = (data: any) => {
  if (editIndex == null) {
    setItems([...items, data]);
  } 
  else {
    setItems(
      items.map((item, i) =>
        i === editIndex ? data : item
      )
    );
    setEditIndex(null);
  }

  reset();
};

  const handleEdit = (item: any, index: number) => {
  setValue("title", item.title);
  setEditIndex(index);
};

 

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
      <div className="w-full max-w-md bg-white shadow-lg rounded-xl p-6">

        <h1 className="text-2xl font-bold text-center mb-4">
          Add / Edit List
        </h1>

        <form onSubmit={handleSubmit(onSubmit)} className="flex gap-2 mb-5">
          <input
            {...register("title")}
            placeholder="Enter text..."
            className="flex-1 border rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          />

          <button
            type="submit"
            className="bg-blue-500 text-white px-4 rounded-lg hover:bg-blue-600"
          >
            {editIndex !== null ? "Update" : "Add"}
          </button>
        </form>
        {/* LIST */}
        <div className="space-y-3">
          {items.map((item, index) => (
            <div
              key={index}
              className="flex justify-between items-center bg-gray-50 p-3 rounded-lg border"
            >
              <span>{item.title}</span>

              <div className="flex gap-2">
                <button
                  onClick={() => handleEdit(item, index)}
                  className="bg-yellow-400 text-white px-2 py-1 rounded hover:bg-yellow-500"
                >
                  Edit
                </button>

                <button
                  className="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600"
                >
                  Delete
                </button>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}