import React, { useEffect, useState } from 'react'
import axios from 'axios'
export default function Demo2() {
    const [data,setData]=useState([])
    const [error,setError]=useState("")
    const fetchdata=()=>{
        axios.get("https://jsonplaceholder.typicode.com/users/").then((response) => {
            setData(response.data)
        }).catch((err) => {
           setError(err.message) 
        });
    }
    useEffect(()=>{
    fetchdata()
    },[]);//empty dependency
  return (
    <div>
        <h3><u>Axios API Demo using then catch</u></h3>
        {
         error ? <p style={{color:"red"}}>{error}</p>:
         data.length==0? <p style={{color:"green"}}>No data found</p>:
         <table border={1}>
            <thead>
                <tr>
                <th>ID</th>
                <th>NAME</th>
                <th>EMAIL</th>
                <th>CITY</th>
                <th>COMPANY NAME</th>
                </tr>
            </thead>
            <tbody>
                {
                    data.map((user,index)=>(
                      <tr key={index}>
                        <td>{user.id}</td>
                        <td>{user.name}</td>
                        <td>{user.email}</td>
                        <td>{user.address.city}</td>
                        <td>{user.company.name}</td>
                      </tr>
                    ))
                }
            </tbody>
         </table>

        }
    </div>
  )
}