import {create} from 'zustand'

export const useCount=create((set,get)=>({
    bears:110,
    increasePopulation: () => set((state:any) => ({ bears: state.bears + 1 })),
    data: [
    { id: 1, name: " React" },
    { id: 2, name: "JavaScript" },
    { id: 3, name: "C++" }
  ],
    deletUser: (id) => set((state:any) => ({ data: state.data.filter((e)=>e.id!=id) })),


}))


