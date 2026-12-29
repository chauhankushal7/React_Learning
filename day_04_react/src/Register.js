import React from 'react'
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

const Register = () => {
    
    const [name,setName] = useState("")
    const [email,setEmail] = useState("")
    const [password,setPassword] = useState("")

    const navigate = useNavigate()
    

    function checkValidation(e){
        e.preventDefault();
        const emailRegx = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/
        const passRegx = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/


        if(name.trim().length<3)
        {
            alert("Name must contain at least 3 characters")
        }
        else if(password.length<6)
        {
            alert("password must contain at least 6 characters")
        }
        else if(passRegx.test(password.trim()))
        {
          alert("invalid password format.")
        }
        else if(!emailRegx.test(email.trim()))
        {
            alert("Invalid email format !")
        }
        else
        {
          const user = {
            "name":name,
            "email":email,
            "password":password
          }
          navigate("/Profile",{state:user})

        }
        


    }

  return (
    <div style={{width:"300px",border:"1px solid blue",padding:"10px 30px",marginTop:"30px",marginLeft:"30px",boxShadow:"0px 0px 4px 0px black",borderRadius:"7px"}}>
      <form action="#" onSubmit={checkValidation}>
        <label htmlFor="">Full Name</label> <br />
        <input type="text" placeholder="Enter your full name"  onChange={(e)=>setName(e.target.value)}/> <br />
        <label htmlFor="">Email</label> <br />
        <input type="email" placeholder='Enter your email'   onChange={(e)=>setEmail(e.target.value)}/> <br />
        <label htmlFor="">Password</label> <br />
        <input type="password" placeholder='Enter your password'  onChange={(e)=>setPassword(e.target.value)}/> <br /> <hr />
        {/* <label htmlFor="">Select Your Gender</label> <br /> <hr />
        Male<input type='radio'name='gender'value='Male' onChange={(e)=>setGender(e.target.value)}></input> <br />
        Female<input type='radio'name='gender'value='Female' onChange={(e)=>setGender(e.target.value)}></input> <br /> <hr />
        <label htmlFor="">Choose your subjects</label> <br /> <hr />
        Discrete Structure <input type='checkbox'></input> <br />
        oop in java <input type='checkbox'></input> <br />
        Mathematics-II <input type='checkbox'></input> <br />
        UI/UX <input type='checkbox'></input> <br />
        Microprocessor <input type='checkbox'></input> <br /> <hr /> */}

        <button type='submit' style={{padding:"7px 10px",width:"100px"}}>Submit</button>




      </form>
      
    </div>
  )
}

export default Register
