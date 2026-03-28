import React, { useState } from 'react'
import './style.css'
import axios from 'axios'

export default function AddUser() 
{
  const [message,setMessage] =useState('')
  const [error,setError] = useState('')

  const [formData, setFormData] = useState({
    name: '',
    gender: '',
    email: '',
    contact: '',
    location: ''
  })

  const handleChange = (e) => 
  {
    const { name, value } = e.target
    setFormData({...formData,[name]: value
    })
  }

  const handleSubmit = async (e) => 
  {
    e.preventDefault()
    // Here you can handle form submission, e.g., send data to an API or update state
    
    try
    {
        const response = await axios.post('http://localhost:2020/userapi/add',formData)
        if(response.status === 201)
        {
          //alert(response.data)
          setError("")
          setMessage(response.data)
        }
    }
    catch(err)
    {
         setMessage("")
         if (err.response?.status === 500) 
        {
           setError("Internal Server Error - Failed to add user")
         } 
         else if (err.request) 
         {
           setError("Network Error - Server not responding")
         } 
         else 
        {
           setError("Bad Request - Check your input")
         }
    }
    
    
    // Reset form
    setFormData({
      name: '',
      gender: '',
      email: '',
      contact: '',
      location: ''
    })
  }

  return (
    <div className="form-container">

  {
    error && <p style={{color:"red",textAlign:"center",fontWeight:"bold"}}>{error}</p>
  }
  {
    message && <p style={{color:"green",textAlign:"center",fontWeight:"bold"}}>{message}</p>
  }


      <h2>Add User</h2>
      <form onSubmit={handleSubmit} className="user-form">
        
        <div className="form-group">
          <label htmlFor="name">Name</label>
          <input type="text" name="name" placeholder="Enter your name" value={formData.name} onChange={handleChange} required />
        </div>

        <div className="form-group">
          <label htmlFor="gender">Gender</label>
          <select name="gender" value={formData.gender} onChange={handleChange} required>
            <option value="">Select Gender</option>
            <option value="Male">Male</option>
            <option value="Female">Female</option>
            <option value="Others">Others</option>
          </select>
        </div>

        <div className="form-group">
          <label htmlFor="email">Email</label>
          <input type="email" name="email" placeholder="Enter your email" value={formData.email} onChange={handleChange} required />
        </div>

        <div className="form-group">
          <label htmlFor="contact">Contact</label>
          <input type="number" name="contact" placeholder="Enter your contact number" value={formData.contact} onChange={handleChange} required />
        </div>

        <div className="form-group">
          <label htmlFor="location">Location</label>
          <input type="text" name="location" placeholder="Enter your location" value={formData.location} onChange={handleChange} required />
        </div>

        <input type="submit" className="submit-btn" value="Add User"/>
      </form>
    </div>
  )
}
