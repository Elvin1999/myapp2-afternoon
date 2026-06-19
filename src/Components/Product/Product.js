import React from "react";

import "./Product.css";

const style = {
  width: "auto",
  margin: "10px",
  textAlign: "center",
  border: "2px solid gray",
};

export default function Product(props) {
  const imgStyle = {
    width: "200px",
    height: "150px",
    border: props.product.hasDiscount ? "4px solid red" : "none",
  };

  return (
    <div style={style}>
      <section style={{ display: "flex" }}>
        <section className="box">
          {props.product.hasDiscount && (
            <h3 className="discount">Discount {props.product.discount}</h3>
          )}
          <img style={imgStyle} src={props.product.avatar} />
        </section>
        <h1>({props.no+1}) </h1> 
        <h1> Product : {props.product.name}</h1>
        <h2> Price : {props.product.price}$</h2>
      </section>
    </div>
  );
}
