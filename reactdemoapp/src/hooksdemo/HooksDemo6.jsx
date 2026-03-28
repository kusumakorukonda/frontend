import React, { useState } from 'react'

export default function HooksDemo6() {

    const[courses,setCourses]=useState(["FSAD","DBMS","OS"])     
    
    
    //const courses=["fsad","dbms","os"]=> can be written like this
  return (
    <div>
      <h3> <u> Hooks Demo 6</u></h3>
        <h4>Total Courses={courses.length}</h4>
      
        <table border={1} brcolor="pink"> 
            <tr>
                <th> SL.No</th>
                <th>Course</th>
            </tr>
            {
                courses.map( (v,i) => (
               <tr key={i}>
                <td>  {i+1}  </td>
                <td>   {v} </td>
                 </tr>
                ))
            }
        </table>

    
    </div>
  )
}
