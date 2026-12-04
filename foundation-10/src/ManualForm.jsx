import React, { useState } from "react";

const ROLES = ["Frontend", "Backend", "Designer", "Manager"];

function ManualForm() {
  const [values, setValues] = useState({
    name: "",
    email: "",
    role: "FrontEnd",
    experience: "",
    cover: "",
  });
  return (
    <div>
      <h1>Manual Form</h1>
    </div>
  );
}

export default ManualForm;
