import LoginForm from "./login-form";

export const metadata = { title: "Login | Blogspace" };

export default function LoginPage({ searchParams }) {
  return <section className="form-panel">
    <p className="eyebrow">WELCOME BACK</p><h1>Log in</h1>
    {searchParams?.registered && <p className="form-success">Account created. You can now log in.</p>}
    <LoginForm />
  </section>;
}
