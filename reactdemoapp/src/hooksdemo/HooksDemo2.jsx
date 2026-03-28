import React, { useState } from 'react'

export default function HooksDemo2() 
{
const [flag,setFlag]= useState(true)  //intial value is true here
const change=()=> {

    setFlag(!flag)
}

//conditional rendering is rendering based on a condition. we use ternery operator for this
  return (
    <div>
      <h3><u>Hooks Demo 2 </u></h3>

      {
       flag?
       <b style={{color:"red"}}>FSAD</b> :
       <b style={{color:"green"}}> DAA </b>
      

      }
      <button onClick={change}>Change</button>
       <hr color="black"/>
    </div>
  )
}
