import React from "react";
import './App.css';
export default function Main(){
    return(
        <div id="main">
            <label id="google">Google</label>
            <i class="fa-solid fa-magnifying-glass"></i>

            <div id="search">
            <input type="search" placeholder="What's on your mind ?" id="input"></input>
            <button>Search</button>
            </div>

        </div>
    )
}