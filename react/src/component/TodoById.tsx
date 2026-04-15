import {
  loadableTodoByIdsAtom,
  refreshId,
  type Todo,
} from "@/atoms/todo.atoms";
import { useAtom } from "jotai";
import React from "react";
import { useParams } from "react-router-dom";

const TodoById = () => {
  const [todosid] = useAtom(loadableTodoByIdsAtom);
  const { id } = useParams();

  const [idx, setIdx] = useAtom(refreshId);

  setIdx(id);

  if (todosid.state == "loading") return <p>Loading...</p>;
  if (todosid.state == "hasError") return <p>Error</p>;
  return (
    <>
      <h1>TodoById</h1>
      <div>{todosid.data.name}</div>
    </>
  );
};

export default TodoById;
