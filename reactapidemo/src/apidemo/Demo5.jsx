import React, { useState } from 'react'

// Importing JSON data from students.json file
import studentdata from './students.json'  

export default function Demo10()
{
    const [students, setStudents] = useState(studentdata) 
     
  return (
    <div>
        <h3><u>Local JSON demo</u></h3>
        {
            students && students.length > 0 ? (
                <table border={1}>
                    <thead>
                        <tr>
                            <th>ID</th>
                            <th>Name</th>
                            <th>Age</th>
                            <th>Course</th>
                        </tr>
                    </thead>
                    <tbody>
                    {
                        students.map((student, i) => (
                        <tr key={i}>
                            <td>{student.id}</td>
                            <td>{student.name}</td>
                            <td>{student.age}</td>
                            <td>{student.course}</td>
                        </tr>
                        ))
                    }
                    </tbody>
                </table>

            ) : (
                <h3>No Data Found</h3>
            )
        }

    </div>
  )
}