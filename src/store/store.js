import {configureStore} from '@reduxjs/toolkit';
import todoReducer from '../slices/todoSlice';
export const store=configureStore({reducer:{todo:todoReducer}});
let previous=store.getState().todo.todoList;
store.subscribe(()=>{const current=store.getState().todo.todoList;if(current!==previous){previous=current;try{window.localStorage.setItem('todoList',JSON.stringify(current));}catch{ /* Keep the current in-memory workspace usable if storage is unavailable. */ } }});
