import React from "react";
import Home from "./Home";

function Registration() {
  const UserData = {
    name: "Ali",
    age: 34,
  };

  const numbers = [1, 2, 3, 4, 5, 6];
  return (
    <>
      <Home user={UserData} />

      <ul>
        {numbers.map((num, index) => {
         return <li key={index}>{num}</li>;
        })}
      </ul>
    </>
  );
}

export default Registration;
