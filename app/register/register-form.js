"use client";
import { useState } from "react";
import { registerAction } from "./actions";
export default function RegisterForm() {
  const [errors, setErrors] = useState({});
  function validate(event) {
    const data = new FormData(event.currentTarget);
    const next = {};
    if (String(data.get("username") || "").trim().length < 4) next.username = "Username must contain at least 4 characters.";
    if (String(data.get("password") || "") !== String(data.get("passwordConfirm") || "")) next.passwordConfirm = "Passwords do not match.";
    setErrors(next);
    if (Object.keys(next).length) event.preventDefault();
  }
  return <form action={registerAction} onSubmit={validate} className="blog-form">
    <label htmlFor="username">Username</label><input id="username" name="username" required />
    {errors.username && <p className="form-error" data-testid="username-error">{errors.username}</p>}
    <label htmlFor="name">Name</label><input id="name" name="name" required />
    <label htmlFor="password">Password</label><input id="password" name="password" type="password" required />
    <label htmlFor="passwordConfirm">Confirm Password</label><input id="passwordConfirm" name="passwordConfirm" type="password" required />
    {errors.passwordConfirm && <p className="form-error" data-testid="passwordConfirm-error">{errors.passwordConfirm}</p>}
    <button className="button" data-testid="register-button" type="submit">Register</button>
  </form>;
}