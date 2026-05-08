
import React, { useState } from 'react'
import { Button } from './ui/button'

function Login() {
    const [name, setName] = useState('Moha')


  return (
    <>
    <div>
        <input type="text" value={name} onChange={(e) => setName(e.target.value)}/>
        <Button>Login</Button>
    </div>
    </>
  )
}

export default Login