import React from "react";

export default function Product() {
  // object
  let products = [
    {
      name: "harpic",
      price: 1500,
      description: "blue in color",
      image:
        "https://eu-images.contentstack.com/v3/assets/blt9ca8222b5acaa556/blt235f5aaa65b86780/677854dfb0b6bd4399bb59b0/Harpic_-_IN_-_en-IN-harpic_power_plus_original_toilet_cleaner.webp",
    },
    {
      name: "harpic",
      price: 1500,
      description: "blue in color",
      image:
        "https://eu-images.contentstack.com/v3/assets/blt9ca8222b5acaa556/blt235f5aaa65b86780/677854dfb0b6bd4399bb59b0/Harpic_-_IN_-_en-IN-harpic_power_plus_original_toilet_cleaner.webp",
    },
  ];
  return (
    // <div style={{height:"400px", width:"300px",border:"1px solid white"}}>
    //     <img src={products.image} style={{height:"60%",width:"100%"}}></img>
    //     <h1>{products.name}</h1>
    //     <h3>{products.price}</h3>
    // </div>

    <div
      style={{
        display: "flex",
        justifyContent: "space-evenly",
        margin: "10px",
      }}
    >
      {products.map((product) => (
        <div
          style={{ height: "400px", width: "300px", border: "1px solid white" }}
        >
          <img
            src={product.image}
            style={{ height: "60%", width: "100%", objectFit: "contain" }}
          ></img>
          <h1>{product.name}</h1>
          <h3>{product.price}</h3>
        </div>
      ))}
    </div>
  );
}
