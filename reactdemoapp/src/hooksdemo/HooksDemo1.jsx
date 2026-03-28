import React, { useState } from 'react'


export default function HooksDemo1() 
{

    const[count,setCount]=useState(0); //intial value
    //count is a state variable and set count is a method to change count value
    
    const increment=()=>{
        setCount(count+1)
    };

    const decrement=()=>{
        if(count<1)
            alert("count is reached to zero")
        else
        setCount(count-1);
    };


  return (
    <div>
      <h3><u> Hooks Demo 1(Counter App)  </u></h3>
      <b> COUNT={count} </b>
      <br/>
      <button onClick={increment}> INCREMENT</button>
      <button onClick={decrement}>DECREMENT </button>
      <hr color="red"/>
    </div>
  )
}
