
//props is used to pass data from one component to another component
//props are immutable and read only
//state is mutable and can be changed by using setState() method 
// import React from 'react'
import PropsDemo2 from './PropsDemo2'

export default function PropsDemo1() {


    const a=10, total=245.70
    const flag= true
    const emp={id:101,name:"klu",gender:"male",age:20}
    const txt="FSAD"
  return (
    <div>
      <h3><u> Props Demo in Functional Components</u></h3>
      <h3><u> I am in Props Demo1</u></h3>
      <h2>Passing Props from demo1 to demo2</h2>
      <PropsDemo2 a={a} total={total} flag ={flag} emp={emp} text={txt} b={10} name="klu"/>
      
    </div>
  )
}
