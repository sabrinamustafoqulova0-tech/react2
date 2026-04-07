import React, { useContext } from 'react'
import { Context } from './App'

const Card3 = () => {
    const countState=useContext(Context)
  return (
    <>
      Comp3
      {countState}
    </>
  )
}

export default Card3
