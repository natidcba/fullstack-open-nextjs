"use client";
import { useFormState } from "react-dom";
import { registerAction } from "./actions";

const initialState = { errors: {}, values: { username: "", name: "" } };

export default function RegisterForm() {
  const [state, formAction] = useFormState(registerAction, initialState);
  return <form action={formAction} className="blog-form">
    <label htmlFor="username">Username</label>
    <input id="username" name="username" required minLength={4} defaultValue={state.values?.username ?? ""} />
    {state.errors?.username && <p className="form-error" data-testid="username-error">{state.errors.username}</p>}
    <label htmlFor="name">Name</label>
    <input id="name" name="name" required defaultValue={state.values?.name ?? ""} />
    {state.errors?.name && <p className="form-error" role="alert">{state.errors.name}</p>}
    <label htmlFor="password">Password</label>
    <input id="password" name="password" type="password" required minLength={4} />
    {state.errors?.password && <p className="form-error" role="alert">{state.errors.password}</p>}
    <label htmlFor="passwordConfirm">Confirm Password</label>
    <input id="passwordConfirm" name="passwordConfirm" type="password" required />
    {state.errors?.passwordConfirm && <p className="form-error" data-testid="passwordConfirm-error">{state.errors.passwordConfirm}</p>}
    <button className="button" data-testid="register-button" type="submit">Register</button>
  </form>;
}
