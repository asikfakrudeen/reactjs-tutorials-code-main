import React, { useState } from "react";
import ProductItem from "./ProductItem";

const Shop = () => {

  let initialState = {
    name: "iPhone7",
    price: 10000,
    description: "8GB RAM with 128GB",
  }

  let [product, setproduct] = useState(initialState);

  return (
    <div>
      <h1> Welcome to My Shop </h1>
      <ProductItem product = {product} />
    </div>
  );
};

export default Shop;