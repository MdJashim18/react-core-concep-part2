import { useState } from "react"

export default function Batsman(){
    let [runs,setRun]= useState(0)

    const [sixes,setSix]= useState(0)

    const handleSingle = () =>{
        const newSingle = runs+1;
        setRun(newSingle)
    }

    const handleFour = () =>{
        const newFour = runs+4;
        setRun(newFour)
    }

    const handleSix = () =>{
        const newSix = runs+6;
        const updateSix = sixes+1 
        setSix(updateSix)
        setRun(newSix)
    }

    return(
        <div>
            <h3>Player : Bangla Batsman</h3>
            <p><small>Six : {sixes} </small></p>
            {
                runs>50 && <p>Your score is 50</p>
            }
            <h1>Score : {runs} </h1>
            <button onClick={handleSingle}>Single</button>
            <button onClick={handleFour}>Four</button>
            <button onClick={handleSix}>Six</button>
        </div>
    )
}