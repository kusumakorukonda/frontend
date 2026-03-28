import React from 'react'

export default function Demo1()
{
    const a=10, total=245.70
    const flag= true
    const emp={id:101,name:"klu",gender:"male",age:20}  //key value

 


    return(
        <div>
            <h3><u> Demo 1</u></h3>
            a={a} <br/>
            total={total}<br/>
            flag={flag.toString()}<br/>
            EMP ID={emp.name}<br/>
            EMP NAME={emp.name}<br/>
            EMP GENDER={emp.gender}<br/>
            EMP AGE={emp.age}<br/>
            <hr color="black"/>
            </div>
    )
}