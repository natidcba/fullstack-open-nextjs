"use client";
import { useEffect, useActionState } from "react";
import { registerAction } from "./actions";
import { useNotification } from "../../components/notification-provider";

const initialState = { errors: {}, values: { username: "", name: "" } };

export default function RegisterForm() {
  const [state, formAction] = useActionState(registerAction, initialState);
  const { notify } = useNotification();
  useEffect(() => {
    if (Object.keys(state.errors ?? {}).length) notify("Please correct the highlighted registration fields.");
  }, [state.errors, notify]);

  return <form action={formAction} className="blog-form">
    <label htmlFor="username">Username</label>
    <input id="username" name="username" required defaultValue={state.values?.username ?? ""} />
    {state.errors?.username && <p className="form-error" data-testid="username-error">{state.errors.username}</p>}
    <label htmlFor="name">Name</label>
    <input id="name" name="name" required defaultValue={state.values?.name ?? ""} />
    {state.errors?.name && <p className="form-error" role="alert">{state.errors.name}</p>}
    <label htmlFor="password">Password</label>
    <input id="password" name="password" type="password" required />
    {state.errors?.password && <p className="form-error" role="alert">{state.errors.password}</p>}
    <label htmlFor="passwordConfirm">Confirm Password</label>
    <input id="passwordConfirm" name="passwordConfirm" type="password" required />
    {state.errors?.passwordConfirm && <p className="form-error" data-testid="passwordConfirm-error">{state.errors.passwordConfirm}</p>}
    <button className="button" data-testid="register-button" type="submit">Register</button>
  </form>;
}
