import React, { useState } from 'react'

export default function HooksDemo5() {

    const[value1,setValue1]=useState(0)
    const[value2,setValue2]=useState(0)
    const[result,setResult]=useState(0)
const add=()=>{
                                                            //Number() is used to convert a string to number, if not used 7+8 will be 78
const output=Number(value1)+Number(value2)                  //u can also write as setResult(Number(value1)+Number(value2))
setResult(output)

}
const sub=()=>{
const output= Number(value1)-Number(value2)
setResult(output)
}

const mul=()=>
{
const output=Number(value1)*Number(value2)
setResult(output)
}

const div=()=>{
const output=Number(value1)/Number(value2)
if(value2==0){
    alert("denominator is 0")
}
else
setResult(output)
}
  return (
    <div>
      <h3><u>Hooks Demo 5 </u></h3>
      First Number<input type="number" onChange={(e)=>{setValue1(e.target.value)}}/><br/> 
      Second Number<input type="number" onChange={(e)=>{setValue2(e.target.value)}}/><br/>
      Result={result}<br/>
      <button onClick={add}>ADD</button>
      <button onClick={sub}>SUB</button>
      <button onClick={mul}>MUL</button>
      <button onClick={div}>DIV</button>
   </div>
  )
}
