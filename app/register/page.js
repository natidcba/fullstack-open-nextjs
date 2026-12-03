import RegisterForm from "./register-form";
export const metadata = { title: "Register | Blogspace" };
export default function RegisterPage() {
  return <section className="form-panel"><p className="eyebrow">JOIN THE COMMUNITY</p><h1>Create account</h1><RegisterForm /></section>;
}
