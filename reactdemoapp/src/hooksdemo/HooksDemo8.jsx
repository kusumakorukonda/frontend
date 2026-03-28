// import React from 'react'

import { useState } from "react"

export default function HooksDemo8() 
{
    const [task,setTask] = useState("")
    const[tasklist,setTaskList] = useState([])

    const handleChange = (e) =>
    {
            setTask(e.target.value)
    }

    const addTask = () =>
    {
        if(task.length==0)
            alert("Enter Task")
        else
            setTaskList([...tasklist,task])
    }

  return (
    <div>
      <h3><u>Hooks Demo 8</u></h3>
      Enter Task<input type="text" onChange={handleChange}/><br/>
      <button onClick={addTask}>Add</button><br/>
      <table border={1}>
        <tr>
            <th>Sl. No.</th>
            <th>Task</th>
        </tr>
            {
                tasklist.map((v,i)=>(
                    <tr key={i}>
                        <td>{i+1}</td>
                         <td>{v}</td>
                    </tr>
                ))
            }
      </table>
    </div>
  )
}