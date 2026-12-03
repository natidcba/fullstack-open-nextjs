import { registerAction } from "./actions";

export const metadata = { title: "Register | Blogspace" };

export default function RegisterPage({ searchParams }) {
  const error = searchParams?.error;
  return <section className="form-panel">
    <p className="eyebrow">JOIN THE COMMUNITY</p><h1>Create account</h1>
    {error && <p className="form-error" role="alert">{error === "password" ? "Passwords do not match." : error === "exists" ? "That username is already taken." : "Username and password must contain at least 4 characters, and name is required."}</p>}
    <form action={registerAction} className="blog-form">
      <label htmlFor="username">Username</label><input id="username" name="username" minLength="4" required />
      <label htmlFor="name">Name</label><input id="name" name="name" required />
      <label htmlFor="password">Password</label><input id="password" name="password" type="password" minLength="4" required />
      <label htmlFor="passwordConfirm">Confirm password</label><input id="passwordConfirm" name="passwordConfirm" type="password" required />
      <button className="button" type="submit">Register</button>
    </form>
  </section>;
}
