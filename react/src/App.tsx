import React from "react";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Home from "./Home";
import CardTodo from "./CardTodo";
import Layout from "./Layout/Layout";

export const App = () => {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index={true} element={<Home />} />
            <Route path="/card" element={<CardTodo />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  );
};

export default App;
