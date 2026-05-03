import React from 'react'

function Navbar({isLoggedin}) {
  return (
    <nav>
        <ul>
            <li>Home</li>
            <li>About</li>
            <li>Contact</li>
            <li>Profile</li>
            <button>{isLoggedin ? "logout" : "login"}</button>
        </ul>
    </nav>
  )
}

export default Navbar