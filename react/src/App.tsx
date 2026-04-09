
import React from "react";
import { BrowserRouter, Routes,Route } from "react-router-dom";
import Layout from "./Layout/Layout";
import Home from "./component/Home";
import Card from "./component/Card";

const App = () => {
  return (
    <>
      <BrowserRouter>
        <Routes>
          <Route element={<Layout />}>
            <Route path="/" element={<Home />} />
            <Route path="/card" element={<Card />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </>
  );
};

export default App;
