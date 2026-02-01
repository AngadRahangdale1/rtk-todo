import {createSlice, nanoid} from "@reduxjs/toolkit";

const initialState = { // initial state can be an object or an array. object can store multiple values and arrays are good for lists.
    // todos list is an array of todo objects
    todos : [{id:1 , text:"Hello World"}] // array of todo objects
}

export const todoSlice = createSlice ({
    name: "todo",
    initialState,
    reducers: { // reducers have properties and each property is a function that defines how to update the state
        addTodo: (state,action) => {
            const todo = {
                id: nanoid(),
                text: action.payload
            }
            state.todos.push(todo) // we can directly mutate the state in redux toolkit    
        },
        removeTodo: (state,action) =>{
            state.todos = state.todos.filter((todo) => todo.id !== action.payload)
        },
        updateTodo: (state,action) => {
            const {id, text} = action.payload; // destructuring the payload to get id and text,destructuring: extracting values from objects or arrays into distinct variables.
            const existingTodo = state.todos.find((todo) => todo.id === id);
            if (existingTodo) {
                existingTodo.text = text;
            }
            else{
                console.warn(`Todo with id ${id} not found`);
            }
        }
    }
});

export const {addTodo, removeTodo, updateTodo} = todoSlice.actions;
export default todoSlice.reducer;

// how to update the todo :- first we need to find the todo by id and then update the text property of that todo object.

