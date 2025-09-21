import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Counter from './counter'
import Batsman from './Batsman'

function App() {
  function handleClick(){
    alert("I am clicked");
  }
  const handleClick2 = () =>{
    alert("I am Jashim");
  }
  const handleSum = (num)=>{
    let newNum = num + 7;
    alert(newNum);
  }
  return (
    <>
      <h3>Vite + React</h3>

      <Batsman></Batsman>
      <Counter></Counter>
     <button onClick={handleClick}>Click Me</button>
     <button onClick={handleClick2}>Click Me2</button>
     <button onClick={()=>handleSum(7)}>Click Me3</button>
    </>
  )
}

export default App
