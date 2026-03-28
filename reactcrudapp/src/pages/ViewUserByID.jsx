import React, { useState } from 'react'
import axios from 'axios'
import './style.css'

export default function ViewUserByID()
 {
  const [id, setId] = useState('')
  const [user, setUser] = useState(null)
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  const handleSearch = async (e) => 
 {
    e.preventDefault()

    try 
    {
        // backtick symbol
      const response = await axios.get(`http://localhost:2020/userapi/display/${id}`)
         // typeof is used to return the type of a variable
      if (typeof response.data === 'object' && response.data !== null) 
      {
        setUser(response.data) // user object (json)
        setError('')
        setMessage('')
      }
      else 
      {
        setUser(null)
        setError('')
        setMessage(response.data) // user id not found (string)
      }
    } 
    catch (err) 
    {
      setUser(null)
      setMessage('')
      setError(err.message)
    }
  }

  return (
    <div className="view-users-container">
      <h2>View User By ID</h2>

      <div className="form-container" style={{ marginTop: '1rem' }}>
        <form onSubmit={handleSearch} className="user-form">
          <div className="form-group">
            <label htmlFor="id">User ID</label>
            <input
              type="number"
              name="id"
              placeholder="Enter User ID"
              value={id}
              onChange={(e) => setId(e.target.value)}
              required
            />
          </div>

          <input type="submit" className="submit-btn" value="Search User" />
        </form>
      </div>

      {error && <p className="error-message">{error}</p>}
      {message && <p className="no-users-message">{message}</p>}

      {user && (
        <div className="table-wrapper" style={{ marginTop: '1.5rem' }}>
          <table className="users-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Gender</th>
                <th>Email</th>
                <th>Contact</th>
                <th>Location</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>{user.id}</td>
                <td>{user.name}</td>
                <td>{user.gender}</td>
                <td>{user.email}</td>
                <td>{user.contact}</td>
                <td>{user.location}</td>
              </tr>
            </tbody>
          </table>
        </div>
      )}
    </div>
  )
}
