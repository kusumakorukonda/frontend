import React from 'react'
import { Routes,Route, Link } from 'react-router-dom'
import Home from './Home'
import AddUser from './AddUser'
import ViewAllUsers from './ViewAllUsers'
import ViewUserByID from './ViewUserByID'
import UpdateUser from './UpdateUser'
import DeleteUser from './DeleteUser'
import NotFound from './NotFound'
import './style.css'

export default function NavBar() {
  return (
    <div>
      
      <nav className="navbar">
        <Link to="/">Home</Link>
        <Link to="user/add">Add User</Link>
        <Link to="user/viewall">View All Users</Link>
        <Link to="user/viewbyid">View User By ID</Link>
        <Link to="user/update">Update User</Link>
        <Link to="user/delete">Delete User</Link>
      </nav>

     <Routes>
        <Route path="/" element={<Home/>}/>
        <Route path="user/add" element={<AddUser/>}/>
        <Route path="user/viewall" element={<ViewAllUsers/>}/>
        <Route path="user/viewbyid" element={<ViewUserByID/>}/>
        <Route path="user/update" element={<UpdateUser/>}/>
        <Route path="user/delete" element={<DeleteUser/>}/>
        <Route path="*" element={<NotFound/>}/>
     </Routes>
     
    </div>
  )
}
