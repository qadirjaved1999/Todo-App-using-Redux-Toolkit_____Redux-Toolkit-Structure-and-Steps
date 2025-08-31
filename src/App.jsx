import React from 'react'
import './App.css'
import AddTodo from './components/AddTodo'
import Todos from './components/Todos'

function App() {

  return (
    <>
      <h1 className='w-full text-center text-3xl font-bold'>Welcome to Redux Toolkit Tutorial</h1>
      <AddTodo />
      <Todos />
    </>
  )
}

export default App
