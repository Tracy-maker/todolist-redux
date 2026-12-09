import {createSlice} from '@reduxjs/toolkit';
import {normalizeTasks} from '../taskModel';
function load(){try{return normalizeTasks(JSON.parse(window.localStorage.getItem('todoList')||'[]'));}catch{return [];}}
const todoSlice=createSlice({name:'todo',initialState:{filterStatus:'all',todoList:load()},reducers:{addTodo:(state,action)=>{state.todoList.push(action.payload);},updateTodo:(state,action)=>{const index=state.todoList.findIndex(t=>t.id===action.payload.id);if(index>=0)state.todoList[index]={...state.todoList[index],...action.payload};},deleteTodo:(state,action)=>{state.todoList=state.todoList.filter(t=>t.id!==action.payload);},updateFilterStatus:(state,action)=>{state.filterStatus=action.payload;}}});
export const {addTodo,updateTodo,deleteTodo,updateFilterStatus}=todoSlice.actions;
export default todoSlice.reducer;
