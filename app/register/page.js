import RegisterForm from "./register-form";
export const metadata = { title: "Register | Blogspace" };
export default function RegisterPage({ searchParams }) {
  const error = searchParams?.error;
  return <section className="form-panel"><p className="eyebrow">JOIN THE COMMUNITY</p><h1>Create account</h1>
    {error && <p className="form-error" role="alert">{error === "exists" ? "That username is already taken." : error === "password" ? "Passwords do not match." : "Username and password must contain at least 4 characters."}</p>}
    <RegisterForm />
  </section>;
}
