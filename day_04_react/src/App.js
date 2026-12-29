import React from 'react'
import {Route,Routes,BrowserRouter} from "react-router-dom"
import Register from './Register'
import Profile from './Profile'

const App = () => {
  return (
    <BrowserRouter>
    <Routes>
        <Route path="/Register" element={<Register/>}></Route>
        <Route path="/Profile" element = {<Profile/>}></Route>
    </Routes>
    </BrowserRouter>

    
  )
}

export default App
