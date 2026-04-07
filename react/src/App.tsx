import React, { createContext, useContext, useState } from 'react'
import Card2 from './Card2'

export const Context=createContext(0)

const App = () => {
  const [count, setCount]=useState(0)
  return (
    <>
      <Context value={count}>
        <button className='p-2 border' onClick={()=>setCount((preve)=>preve+1)}>
          Click
        </button>
        <Card2/>
      </Context>
    </>
  )
}

export default App
