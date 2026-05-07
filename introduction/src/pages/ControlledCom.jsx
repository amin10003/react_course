import React from "react";
import { useState } from "react";

function ControlledCom() {
  const [name, setName] = useState(" ");
  return (
    <>
      <form className="bg-gray-200 mx-10 p-4 shadow-md min-h-[60vh] my-8 shadow-[#333] flex flex-col items-center justify-center ">
        <h1 className="text-center text-3xl font-bold">Controlled Form</h1>
        <label className="py-4">
          Name:
          <input
          className="px-2 mx-2"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
        </label>

        <div>you typed : {name}</div>
      </form>
    </>
  );
}

export default ControlledCom;
