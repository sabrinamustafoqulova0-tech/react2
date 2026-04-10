import React from 'react'
import type { RootState } from './store/store'
import { useSelector, useDispatch } from 'react-redux'
import { decrement, increment } from './store/counterSlice'



export const CardTodo = () => {
  const count = useSelector((state: RootState) => state.counter.value)
  const dispatch = useDispatch()
  return (
    <>
      <div className='flex mt-3 justify-center gap-5 text-2xl'>
        <button
        className='border rounded-[5px] px-3'
          onClick={() => dispatch(increment())}
        >
          +
        </button>
        <span>{count}</span>
        <button
        className='border rounded-[5px] px-3'
          onClick={() => dispatch(decrement())}
        >
          -
        </button>
      </div>
      <div>

      </div>
    </>
  )
}

export default CardTodo

