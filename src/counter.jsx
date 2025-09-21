import { useState } from "react"

export default function Counter(){
    const [count,setCount]= useState(0)

    const handleAdd = () =>{
        console.log("Add button click")
        const newCount = count+1;
        setCount(newCount);
    }

    const CountStyle = {
        border : '2px solid yellow'
    }
    return(
        <div style={CountStyle}>
            <h>Count : {count} </h>
            <button onClick={handleAdd}>Add : </button>
        </div>
    )
}