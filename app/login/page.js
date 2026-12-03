import LoginForm from "./login-form";

export const metadata = { title: "Login | Blogspace" };

export default async function LoginPage({ searchParams }) {
  const params = await searchParams;
  return <section className="form-panel">
    <p className="eyebrow">WELCOME BACK</p><h1>Log in</h1>
    {params?.registered && <p className="form-success">Account created. You can now log in.</p>}
    <LoginForm />
  </section>;
}
