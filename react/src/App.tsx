import React, { createContext, useState } from 'react'
import CardTodo from './CardTodo'


export const Context=createContext(0)
const App = () => {
  const [count, setCount]=useState(0)
  return (
    <>
    <Context value={count}>
        <button className='p-2 border' onClick={()=>setCount((preve)=>preve+1)}>
          Click
        </button>

        <CardTodo/>
    </Context>
    </>
  )
}

export default App
