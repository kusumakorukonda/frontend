//import { useState } from 'react'
//import reactLogo from './assets/react.svg'
//import viteLogo from '/vite.svg'
//import './App.css'
import Demo1 from "./components/Demo1"
import Demo2 from "./components/Demo2"
import HooksDemo1 from "./hooksdemo/HooksDemo1"
import HooksDemo2 from "./hooksdemo/HooksDemo2"
import HooksDemo3 from "./hooksdemo/HooksDemo3"
import HooksDemo4 from "./hooksdemo/HooksDemo4"
import HooksDemo5 from "./hooksdemo/HooksDemo5"
import HooksDemo6 from "./hooksdemo/HooksDemo6"
import HooksDemo7 from "./hooksdemo/HooksDemo7"
import HooksDemo8 from "./hooksdemo/HooksDemo8"
import HooksDemo9 from "./hooksdemo/HooksDemo9"
import HooksDemo10 from "./hooksdemo/HooksDemo10"
import PropsDemo1 from "./propsdemo/PropsDemo1"
import PropsDemo3 from "./propsdemo/PropsDemo3"
import StateDemo1 from "./statedemo/StateDemo1"
import StateDemo2 from "./statedemo/StateDemo2"

function App() {
   const a=10, total=245.70
    const flag= true
    const emp={id:101,name:"klu",gender:"male",age:20}
    const txt="FSAD"
  

  return (
    <div>
      <h1 style={{color:"red",textAlign:"center"}}>React Demo App</h1>
      <p>React JS - Front end Technology (SPA)</p>
      <Demo1/>
      <Demo2/>
      <PropsDemo1/>
      <PropsDemo3 a={a} total={total} flag ={flag} emp={emp} text={txt} b={10} name="klu"/>

      <StateDemo1/>
      <StateDemo2/>


      <HooksDemo1/>
<HooksDemo2/>
<HooksDemo3/>
<HooksDemo4/>
<HooksDemo5/>
<HooksDemo6/>
<HooksDemo7/>
<HooksDemo8/>
<HooksDemo9/>
<HooksDemo10/>

    </div>
  )
}

export default App
