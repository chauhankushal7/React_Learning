import React from "react";
import './App.css';
import Header from './Header';
import Main from './Main';
import Student from "./Student";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import Product from "./Product";

export default function App(){
  return(
    <div>
      {/* <Header/>
      <Main/> */}

      {/* <Student name = {"kushal"} roll = {14}/> */}
      {/* <BrowserRouter>
      <Routes>
        <Route path="/" element ={<Header/>}></Route>
        <Route path="/home" element={<Main/>}></Route>

      </Routes>
      </BrowserRouter> */}
      <Product/>
      
    </div>
  )
}