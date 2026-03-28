import React, { useState, useEffect } from 'react'
import axios from 'axios'
import './style.css'

export default function ViewAllUsers() 
{
  const [users, setUsers] = useState([])
  const [userCount, setUserCount] = useState('')
  const [error, setError] = useState("")

  const fetchUsers = async () => {
    try 
    {
      setError("")
      const response = await axios.get('http://localhost:2020/userapi/displayall')
      setUsers(response.data) // users data [json]
    } 
    catch (err) 
    {
      setError(err.message)
    }
  }

  const fetchUserCount = async () => {
    try 
    {
      const response = await axios.get('http://localhost:2020/userapi/usercount')
      setUserCount(response.data)
    } 
    catch (err) 
    {
      setError(err.message)
    }
  }

  useEffect(() => {
    fetchUsers()
    fetchUserCount()
  }, []) // empty dependecy

  return (
    <div className="view-users-container">
    <h2>View All Users</h2>
      {error ? (
          <p className="error-message">{error}</p>
      ) : (
        <div>
          {userCount && <p className="no-users-message">{userCount}</p>}
          {users.length === 0 ? (
            <p className="no-users-message">No users found.</p>
          ) : (
            <div className="table-wrapper">
              <table className="users-table">
                <thead>
                  <tr>
                    <th>ID</th>
                    <th>Full Name</th>
                    <th>Gender</th>
                    <th>Email</th>
                    <th>Contact</th>
                    <th>Location</th>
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
