import React, { useState } from "react";
import axios from "axios";

function Login() {
  const [form, setForm] = useState({
    email: "",
    password: ""
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await axios.post(
        "https://worksheet-auth.mashupstack.com/login",
        form
      );

      console.log("Token:", res.data.token);
      alert("Successfully Logged In");

    } catch (error) {
      alert(error.response.data.message || "Login Failed");
    }
  };

  return (
    <div className="container mt-5">
      <h3>Login</h3>

      <form className="card p-4" onSubmit={handleSubmit}>
        <input
          className="form-control mb-2"
          placeholder="Email"
          name="email"
          onChange={handleChange}
        />

        <input
          type="password"
          className="form-control mb-2"
          placeholder="Password"
          name="password"
          onChange={handleChange}
        />

        <button className="btn btn-success">Login</button>
      </form>
    </div>
  );
}

export default Login;
