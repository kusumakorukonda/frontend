import React, { useState } from 'react'
import axios from 'axios'
import './style.css'

export default function UpdateUser() 
{
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')
  const [formData, setFormData] = useState({
    id: '',
    name: '',
    contact: '',
    location: ''
  })

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData({ ...formData, [name]: value })
  }

  const handleSubmit = async (e) => 
  {
    e.preventDefault()

    try {
      const response = await axios.put('http://localhost:2020/userapi/update', formData)

      if (response.status === 200) 
      {
        setError('')
        setMessage(response.data)
        setFormData({
          id: '',
          name: '',
          contact: '',
          location: ''
        })
      }
    } 
   catch(err)
    {
         setMessage("")
         if (err.response?.status === 500) 
        {
           setError("Internal Server Error - Failed to update user")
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
  }

  return (
    <div className="form-container">
      {error && <p style={{ color: 'red', textAlign: 'center', fontWeight: 'bold' }}>{error}</p>}
      {message && <p style={{ color: 'green', textAlign: 'center', fontWeight: 'bold' }}>{message}</p>}

      <h2>Update User</h2>
      <form onSubmit={handleSubmit} className="user-form">
        <div className="form-group">
          <label htmlFor="id">User ID</label>
          <input type="number" name="id" placeholder="Enter user ID" value={formData.id} onChange={handleChange} required />
        </div>

        <div className="form-group">
          <label htmlFor="name">Name</label>
          <input type="text" name="name" placeholder="Enter your name" value={formData.name} onChange={handleChange} required />
        </div>

        <div className="form-group">
          <label htmlFor="contact">Contact</label>
          <input type="number" name="contact" placeholder="Enter your contact number" value={formData.contact} onChange={handleChange} required />
        </div>

        <div className="form-group">
          <label htmlFor="location">Location</label>
          <input type="text" name="location" placeholder="Enter your location" value={formData.location} onChange={handleChange} required />
        </div>

        <input type="submit" className="submit-btn" value="Update User" />
      </form>
    </div>
  )
}
