import { atom } from "jotai"
import { loadable } from "jotai/utils"
import axios from "axios"

const Api="http://37.27.29.18:8001/api/to-dos"
export const ApiImage="http://37.27.29.18:8001/images"

const triggerAtom=atom(false)


const GetUser=atom(async(get,set)=>{
    get(triggerAtom)
    try {
        let {data}=await axios.get(Api)
        return data.data
    } catch (error) {
        console.error(error);
    }
})

export let GetTodoAtom=loadable(GetUser)












