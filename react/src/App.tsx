import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Layout from "./Layout/Layout";
import Home from "./component/Home";
import Todo from "./component/Todo";
import TodoById from "./component/TodoById";

const App = () => {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Home />} />
            <Route path="/todo" element={<Todo />} />
            <Route path="/todo/:id" element={<TodoById />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  );
};

export default App;
