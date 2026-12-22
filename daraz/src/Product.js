import React from "react";

export default function Product(){
    let products = [
        {
            "name":"Smart Watch Strap",
            "price":67,
            "rating":4,
            "image":"https://img.drz.lazcdn.com/g/kf/S03af7031cb294231ba1d8fcc22db854fN.jpg_400x400q80.jpg_.avif"
        },
         {
            "name":"Helicopter",
            "price":700,
            "rating":4,
            "image":"https://img.drz.lazcdn.com/static/np/p/f96266f78d06f38e6b9d3a39ba535e74.jpg_400x400q80.jpg_.avif"
        },
        {
            "name":"Waterproof Bathroom Slipper",
            "price":149,
            "rating":4,
            "image":"https://img.drz.lazcdn.com/g/kf/Sa5ba0cb8b8494dc0b08ff7d34a12a4a9w.jpeg_400x400q75.jpg"
        },
        {
            "name":"Metal Speaker",
            "price":449,
            "rating":4,
            "image":"https://img.drz.lazcdn.com/g/kf/S67a0ced8a2a4418d88323fc4f6ec5e998.jpg_400x400q80.jpg_.avif"
        },
        {
            "name":"BT Speaker",
            "price":1006,
            "rating":4,
            "image":"https://img.drz.lazcdn.com/static/np/p/6525dedc862c9d0c4b48582da27ca1d2.jpg_400x400q80.jpg_.avif"
        },
        {
            "name":"Ultima Thunder Speaker",
            "price":14989,
            "rating":4.5,
            "image":"https://img.drz.lazcdn.com/g/kf/S6f011d538ed547f6927e8933325730d2W.png_400x400q80.png_.avif"
        }
    ]

    return(
        <div style={{display:"flex",justifyContent:"space-evenly",flexWrap:"wrap",margin:"20px"}}>
            {products.map((p)=>(
                <div style={{width:"200px",border:"1px solid black",display:"flex",flexDirection:"column",justifyContent:"center"}}>
                    <img src={p.image} style={{height:"60%",width:"100%",objectFit:"contain"}}></img>
                    <h1 style={{fontSize:"17px",marginLeft:"7px"}}>{p.name}</h1>
                    <h4 style={{marginLeft:"7px",color:"orange"}}>RS.{p.price}</h4>
                    <h4 style={{fontSize:"13px",marginLeft:"7px"}}>Rating:⭐⭐⭐⭐★({p.rating})</h4>
                </div>

            ))}

        </div>
    )
}