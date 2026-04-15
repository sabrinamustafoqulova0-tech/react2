import React from 'react'
import { ApiImage, GetTodoAtom } from './atoms/todo.atom'
import { useAtom } from 'jotai'

const App = () => {
  const [data]=useAtom(GetTodoAtom)

  if(data=="loading"){
    return <h1>
      ...Loading
    </h1>
  }
  return (
    <>
      <div className='flex flex-wrap gap-[30px]'>
        {
          data?.data?.map((e)=>{
            return(
              <div className='border p-[20px] w-[200px]'>
                <h1>{e.name}</h1>
                <div>
                  {e.images.map((img)=>{
                    <img src={ApiImage+"/"+} alt="" />
                  })}
                </div>
              </div>
            )
          })
        }
      </div>
    </>
  )
}

export default App
