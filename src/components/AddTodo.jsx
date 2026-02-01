import React from 'react'
import { useState } from 'react'
import {useDispatch} from 'react-redux'
// dipatch reducer ko use krk stire me change krta hai
import {addTodo} from '../features/todoSlice'
function AddTodo() {
    const [input, setInput] = useState("");
    const dispatch = useDispatch();

    const addTodoHandler = (e) =>{
        e.preventDefault();
        dispatch(addTodo(input));
        setInput("");
    }
  return (
    <form
    onSubmit={addTodoHandler} className="space-x-3 mt-12">

        <input type="text"
        placeholder="Add a new todo"
        className="bg-gray-800 rounded border border-gray-700 
        py-1 px-3 leading-8 transition-colors duration-200 ease-in-out
        focus:border-indigo-500 focus:ring-2 focus:ring-indigo-900
        text-base outline-none text-gray-200"
        value={input}
        onChange={(e)=>setInput(e.target.value)}/>
        <button type="submit"
        className="bg-indigo-500 text-white rounded px-3 py-1">
        Add Todo
        </button>
         
    </form>
  )
}

export default AddTodo