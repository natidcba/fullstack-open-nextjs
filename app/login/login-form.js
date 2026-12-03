"use client";
import { useState } from "react";
import { signIn } from "next-auth/react";
import { useNotification } from "../../components/notification-provider";

export default function LoginForm() {
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { notify } = useNotification();
  async function submit(event) {
    event.preventDefault();
    setLoading(true);
    setError("");
    const data = new FormData(event.currentTarget);
    const result = await signIn("credentials", { username: data.get("username"), password: data.get("password"), redirect: false });
    setLoading(false);
    if (result?.error) {
      setError("Invalid username or password.");
      notify("Login failed. Check your username and password.");
    } else {
      notify("Welcome back!");
      window.location.assign("/");
    }
  }
  return <form onSubmit={submit} className="blog-form">
    {error && <p className="form-error" data-testid="error-message" role="alert">{error}</p>}
    <label htmlFor="username">Username</label><input id="username" name="username" required />
    <label htmlFor="password">Password</label><input id="password" name="password" type="password" required />
    <button className="button" data-testid="login-button" type="submit" disabled={loading}>{loading ? "Signing in…" : "Login"}</button>
  </form>;
}
