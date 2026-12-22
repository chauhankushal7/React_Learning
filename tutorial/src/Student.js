import React from "react";

export default function Student({name,roll}){
    let a = 5;
    let b = 2;
    let sum = a+b;
    return(
        <div>My name is {name} and roll is {roll}
        <h1>{a}+{b} = {a+b}</h1>
        </div>
    )
}