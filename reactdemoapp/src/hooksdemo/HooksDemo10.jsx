import React from 'react'
import { useState } from 'react'

export default function HooksDemo10() {
//instead of using 5 hook varibales, we used them as a single object
    const[formdata,setFormdata]= useState({
        id:"",
        name:"",
        gender:"",
        email:"",
        location:""
    })

    const handleChange=(e)=>{
        const {name,value}= e.target       //destructing of an array
        setFormdata({...formdata,[name]:value})
    }
    const handleSubmit =(e)=>{
        e.preventDefault()
        console.log(formdata)
        alert("Data Submitted")
    }
  return (
    <div>
      <h3><u> Hooks Demo 10</u></h3>
      <form onSubmit={handleSubmit}>

        <label>ID</label>
        <input type="number" name="id" value={formdata.id} onChange={handleChange} placeholder="Enter ID" required/>
        <br/>
        <label>Name</label>
        <input type="text" name="name" value={formdata.name} onChange={handleChange} placeholder="Enter Name" required/>
        <br/>
        <label>Gender</label>
        <select name="gender" value={formdata.gender} onChange={handleChange} required>
           <option value="">Select Gender</option>
           <option value="Male">Male</option>
           <option value="Female">Female</option>
           <option value="Other">Other</option>
        </select>
        <br/>
        <label>Email</label>
        <input type="email" name="email" value={formdata.email} onChange={handleChange} placeholder="Enter Email" required/>
        <br/>
        <label>Location</label>
        <input type="text" name="location" value={formdata.location} onChange={handleChange} placeholder="Enter Location" required/>
        <br/>
        <button type="submit">Submit</button>
     </form>

    </div>
  )
}
