import React from 'react'
import { useLocation } from 'react-router-dom'


const Profile = () => {
    const location = useLocation()
    const user = location.state
    
  return (
    <div style={{width:"400px",border:"1px solid black",marginLeft:"30px",marginTop:"30px",boxShadow:"0px 1px 4px 0px black",borderRadius:"7px"}}>
        <h2 style={{textAlign:'center'}}>User details</h2>
      <h1 style={{fontSize:"15px",marginLeft:"10px",textDecoration:"underline"}}>Name:{user.name}</h1>
      <p style={{marginLeft:"10px",textDecoration:"underline"}}>Email:{user.email}</p>
      <p style={{marginLeft:"10px",textDecoration:"underline"}}>Password:{user.password}</p>
    </div>
  )
}

export default Profile
