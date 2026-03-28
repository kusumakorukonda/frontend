import React, { useEffect, useState } from 'react'
import axios from 'axios'
import './style.css'

export default function DeleteUser() {
  const [users, setUsers] = useState([])
  const [message, setMessage] = useState('')
  const [error, setError] = useState('')

  const fetchUsers = async () => {
    try 
    {
      setError('')
      const response = await axios.get('http://localhost:2020/userapi/displayall')
      setUsers(response.data)
    } 
    catch (err)
    {
      setError(err.message)
    }
  }

  useEffect(() => {
    fetchUsers()
  }, [])

  const handleDelete = async (id) => 
  {
    try {
      const response = await axios.delete('http://localhost:2020/userapi/delete', {
        params: { id } // request param (?)
      })
      setError('')
      setMessage(response.data)
      fetchUsers()
    } 
    catch (err) 
    {
      setMessage('')
      setError(err.message)
    }
  }

  return (
    <div className="view-users-container">
      <h2>Delete User</h2>
      {error ? (
        <p className="error-message">{error}</p>
      ) : (
        <div>
          {message && <p style={{ color: 'green', textAlign: 'center', fontWeight: 'bold' }}>{message}</p>}
          {users.length === 0 ? (
            <p className="no-users-message">No users found.</p>
          ) : (
        <div className="table-wrapper">
          <table className="users-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Name</th>
                <th>Gender</th>
                <th>Email</th>
                <th>Contact</th>
                <th>Location</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user.id}>
                  <td>{user.id}</td>
                  <td>{user.name}</td>
                  <td>{user.gender}</td>
                  <td>{user.email}</td>
                  <td>{user.contact}</td>
                  <td>{user.location}</td>
                  <td>
                    <button
                      type="button"
                      className="submit-btn"
                      style={{ marginTop: 0, padding: '0.45rem 0.8rem', fontSize: '0.9rem' }}
                      onClick={() => {
                        if (window.confirm(`Are you sure you want to delete user "${user.name}"?`)) {
                          handleDelete(user.id)
                        }
                      }}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
            </div>
          )}
        </div>
      )}
    </div>
  )
}
