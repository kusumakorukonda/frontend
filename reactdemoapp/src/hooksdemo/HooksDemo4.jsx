import React, { useState } from 'react'

//here e means event; 
  //e.target means input field; 
  // e.target.value means the value of the input field
export default function HooksDemo4() {
   const[name,setName]= useState("")
   const handleChange=(e)=>{
//alert("hello")
//console.log(e.target.value)           
            setName(e.target.value)                         
                                     
   }


  return (
    <div>
      <h2><u>Hooks Demo 4  </u></h2>
      <label>Enter Name</label>
      <input type="text" onChange={handleChange}/>
      <br/>
      Typed Text={name}<br/>
      name={name.toLowerCase()}<br/>
      NAME={name.toUpperCase()}<br/>
      Length={name.length}
      <hr color="black"/>

    </div>
  )
}
