import React from 'react'

export default function PropsDemo2(props) {
  return (
    <div>
      <h3> <u> I am in Props Demo2 </u></h3>
      a={props.a}<br/>
      total={props.total}<br/> 
      flag={props.flag.toString()} <br/>
      EMP ID={props.emp.id}<br/>
      EMP NAME={props.emp.name}<br/>
      EMP AGE={props.emp.age}<br/>
      EMP GENDER={props.emp.gender}<br/>
      b={props.b} <br/>
      name={props.name}<br/>
      text={props.text} <br/>
       <hr color="black"/>

    </div>
  )
}
