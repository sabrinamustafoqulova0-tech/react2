import axios from "axios";
import { atom } from "jotai";
import { loadable } from "jotai/utils";

export interface Iimage {
  id: number;
  imageName: string;
}

export interface Todo {
  id: number;
  name: string;
  description: string;
  isCompleted: boolean;
  images: Iimage[];
}

const API = "http://37.27.29.18:8001/api/to-dos";
const APICompleted = "http://37.27.29.18:8001/completed";
export const refreshAtom = atom(0);
export const refreshId = atom(null);

const GetUser = atom(async (get) => {
  try {
    get(refreshAtom);

    const { data } = await axios.get(API);

    return data.data;
  } catch (error) {
    console.error(error);
  }
});

export const loadableTodosAtom = loadable(GetUser);

const GetById = atom(async (get) => {
  try {
    const id = get(refreshId);
    if (id) {
      const { data } = await axios.get(`${API}/${id}`);

      return data.data;
    }
  } catch (error) {
    console.error(error);
  }
});

export const loadableTodoByIdsAtom = loadable(GetById);

export const deleteTodoAtom = atom(null, async (get, set, id: number) => {
  try {
    await axios.delete(`${API}?id=${id}`);
    const prev = get(refreshAtom);
    set(refreshAtom, prev + 1);
  } catch (error) {
    console.error(error);
  }
});

export const addUserAtom = atom(null, async (get, set, newuser) => {
  try {
    await axios.post(API, newuser);
    const prev = get(refreshAtom);
    set(refreshAtom, prev + 1);
  } catch (error) {
    console.error(error);
  }
});

export const editUserAtom = atom(null, async (get, set, editedUser) => {
  try {
    await axios.put(API, editedUser);
    const prev = get(refreshAtom);
    set(refreshAtom, prev + 1);
  } catch (error) {
    console.error(error);
  }
});

export const editComplitedAtom = atom(null, async (get, set, id: number) => {
  try {
    await axios.put(`${APICompleted}?id=${id}`);
    const prev = get(refreshAtom);
    set(refreshAtom, prev + 1);
  } catch (error) {
    console.error(error);
  }
});
