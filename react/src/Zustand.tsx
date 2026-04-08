import React from "react";
import { useCount } from "./store/store";

const Zustand = () => {
  const { bears, increasePopulation, data, deletUser } = useCount(
    (state) => state,
  );

  return (
    <div className="px-[100px]">
      <h1>{bears}</h1>
      <button onClick={() => increasePopulation()}>+</button>

      <div className="flex gap-2 mt-4">
        {data.map((e) => {
          return (
            <div className="border p-3 rounded-2xl" key={e.id}>
              <p>{e.name} </p>
              <button
                onClick={() => {
                  deletUser(e.id);
                }}
              >
                Delete
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Zustand;
