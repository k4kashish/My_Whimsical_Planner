import { useState } from "react";
import api from "./api";

export default function Login({ onLogin }) {
  const [isNew, setIsNew] = useState(false);
  const [form, setForm] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const set = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const submit = async (e) => {
    e.preventDefault();
    try {
      const { data } = await api.post(isNew ? "/auth/register" : "/auth/login", form);
      localStorage.setItem("token", data.token);
      localStorage.setItem("name", data.name);
      onLogin();
    } catch (err) {
      setError(err.response?.data?.message || "Cannot reach the server");
    }
  };

  return (
    <form className="card login" onSubmit={submit}>
      <h1>🌿 My Whimsical Planner</h1>
      {isNew && <input name="name" placeholder="Name" onChange={set} required />}
      <input name="email" type="email" placeholder="Email" onChange={set} required />
      <input name="password" type="password" placeholder="Password" onChange={set} required minLength={6} />
      {error && <p className="error">{error}</p>}
      <button>{isNew ? "Create account" : "Log in"}</button>
      <button type="button" className="plain" onClick={() => setIsNew(!isNew)}>
        {isNew ? "I already have an account" : "I am new here"}
      </button>
    </form>
  );
}
