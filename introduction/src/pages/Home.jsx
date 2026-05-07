import React from "react";
import { useEffect, useState } from "react";
function Home() {
   const [isDarkMode, setisDarkMode] = useState(true)
   const [name, setName] = useState('')
   const [count, setCount] = useState(0)
  function changeTheme() {
    setisDarkMode(!isDarkMode)
  }
 
 
  useEffect(() => {
    console.log("Learning React Hooks",name, isDarkMode, count);
  }, [count]);
  return (
    <>
      <div className="mx-auto flex flex-col text-xl items-center gap-6 py-6">
        <h1 className="text-2xl text-center">Welcome</h1>
        <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Type Here:" />
        <button onClick={changeTheme}>
          {isDarkMode ? "light mode" : " dark mode"}
        </button>
        <span>{count}</span>
        <div className="flex justify-evenly gap-2">
            <button onClick={() => setCount(count + 1)}>Add</button>
            <button onClick={() => setCount(count - 1)}>Subtract</button>
            <button onClick={() => setCount(0)}>Rest</button>
        </div>
      </div>
    </>
  );
}

export default Home;
