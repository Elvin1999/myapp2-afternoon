import React from "react";

const name = "Elvin";
const age = 7;

export default function Todo() {
  return (
    <div>
      <ul style={{
        backgroundColor:"springgreen",
        border:"2px solid deeppink",
        padding:"20px",
        width:"50%",
        margin:"auto",
        marginTop:"100px"
      }}>
        <li>Your name is {name}</li>
        <li>Your age is {age}</li>
        <li>Write Code</li>
        <li>Read book</li>
        <li>Play Court Tennis</li>
      </ul>
    </div>
  );
}
