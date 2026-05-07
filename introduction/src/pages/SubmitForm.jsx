import React, { useState } from "react";

function SubmitForm() {
  const [email, setEmail] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    console.log("Submitted Email", email)
  }
  return <form className="mx-auto flex flex-col text-2xl my-8 p-6 " onSubmit={handleSubmit}>
    <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
    <button type="submit">Submit</button>
  </form>;
}

export default SubmitForm;
