import React from 'react'
import { BrowserRouter, Route, Routes } from 'react-router-dom'
import Layout from './Layout/Layout'
import InfoTodo from './InfoTodo'
import TodoCard from './component/TodoCard'

const App = () => {
  return (
    <>
       <BrowserRouter>
    <Routes>
       <Route  element={<Layout />}>
    <Route path="/" element={<TodoCard />} />
  </Route>
  <Route path="/:id" element={<InfoTodo />} />
    </Routes>
  </BrowserRouter>,
    </>
  )
}

export default App
