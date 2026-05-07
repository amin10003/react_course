import React from "react";
import { useState } from "react";

function MultiInputForm() {
  const [formData, setFormData] = useState({
    username: "",
    email: "",
  });

  function handleChange(e) {
    const { name, value } = e.target;

    setFormData({
      ...formData,
      [name]: value,
    });
  }
  return (
    <>
      <div className="size-128 mx-auto block my-12 bg-gray-800 text-white rounded-md shadow-md shadow-mauve-800 ">
        <h1 className="text-center my-6 text-3xl">Register Form</h1>
        <form className="w-full my-4 flex flex-col gap-2">
          <input
            className="p-2 rounded mx-4 my-2 w-[90%]"
            type="text"
            name="username"
            value={formData.username}
            onChange={handleChange}
            placeholder="Username"
          />

          <input
            className="p-2 rounded mx-4 my-2 w-[90%]"
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="Email"
          />
          <div className="p-2 rounded mx-4 my-2 w-[90%]">
            <div className="h-1/2 w-full">{formData.username}</div>
            <div className="h-1/2 w-full">{formData.email}</div>
          </div>
        </form>
      </div>
    </>
  );
}

export default MultiInputForm;
