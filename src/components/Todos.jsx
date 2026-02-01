import React from 'react'
import { useSelector, useDispatch } from 'react-redux'
import { removeTodo } from '../features/todoSlice'

function Todos() {
    const todos = useSelector((state) => state.todo.todos);
    const dispatch = useDispatch();

    return (
        <>
        <div>Todos</div>
        <ul className="list-none">
            {todos.map((todo) => (
                <li key={todo.id} className="mt-4 flex justify-between items-center bg-zinc-800 px-4 py-2 rounded">
                    <div className='text-white'>{todo.text}</div>
                    <button
                        className="bg-red-500 text-white rounded px-3 py-1 mx-2"
                        onClick={() => dispatch(removeTodo(todo.id))}
                    >
                        Delete
                    </button>
                </li>
            ))}
        </ul>
        </>
    )
}

export default Todos