import React, { useState } from 'react'
import './style.css'
// score is a varibale and setscrore is a method
export default function HooksDemo3() {

const[score,setScore]= useState(0)

const onerunscore=()=>{
  setScore(score+1)
}



const tworunscore=()=>{
  setScore(score+2)
}


const threerunscore=()=>{
  setScore(score+3)
}


const fourrunscore=()=>{
  setScore(score+4)
} 


const sixrunscore=()=>{
  setScore(score+6)
}

const resetscore=()=>{
  setScore(0)
}

{
  return (
    <div >
      <h3><u> Hooks Demo 3(Cricket Score App) </u></h3>
      Score={score}
      <br/>
      <button onClick={onerunscore}>1D</button>
      <button onClick={resetscore}>RESET</button>
      <button onClick={tworunscore}>2D</button>
      <button onClick={threerunscore}>3D</button>
      <button onClick={fourrunscore}>4D</button>
      <button onClick={sixrunscore}>6D</button>
    </div>
  )
}
}