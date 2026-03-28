import React from 'react'
import { useRef } from 'react'

export default function HooksDemo7() {

const unameRef=useRef(null)
const pwdRef=useRef(null)

const handleLogin=()=>{
const uname=unameRef.current.value  
const pwd=pwdRef.current.value  

if(uname.length==0)
    alert("Enter Username")

else if(pwd.length==0)
    alert("Enter Password")
else{
    if(uname=="admin" && pwd=="admin")
        alert("Login Success")
    else
        alert("Login Fail")

}

}
  return (
    <div>
      <h3><u> Hooks Demo 7</u></h3>
      Username<input type="text" ref={unameRef}/><br/>
      Password<input type="password" ref={pwdRef}/><br/>
      <button> Login</button>
    </div>
  )
}
