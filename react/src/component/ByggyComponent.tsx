import React, { useState } from 'react'

const ByggyComponent = () => {
    const [count, setCount]=useState()
    if(count==3){
        throw new Error("Oй Барнома кафид")
    }
  return (
    <>
      <div>
        <h2>Ин компоненти хатарнок аст : {count}</h2>
        <button onClick={()=>setCount(count+1)}>Зиёд кардан</button>
      </div>
    </>
  )
}

export default ByggyComponent
