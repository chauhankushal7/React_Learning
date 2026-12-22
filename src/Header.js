import React from "react";
import "./App.css";
import { Link } from "react-router-dom";
 export default function Header(){
    return(
        <div id="header">
            <li><Link to='/home'>Gmail</Link></li>
            <li>Images</li>
            <a href="#">K</a>
        </div>
    )
 }