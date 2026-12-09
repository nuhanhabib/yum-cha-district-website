"use client";

import { useActionState, useState } from "react";
import Link from "next/link";
import { login, signup } from "@/lib/actions/auth";
import styles from "./Auth.module.css";

function Field({ label, error, children }) {
  return (
    <label className={`${styles.field} ${error ? styles.invalid : ""}`}>
      <span>{label}</span>
      {children}
      {error && <small role="alert">{error}</small>}
    </label>
  );
}

function PasswordInput(props) {
  const [show, setShow] = useState(false);
  return (
    <div className={styles.pw}>
      <input type={show ? "text" : "password"} {...props} />
      <button type="button" onClick={() => setShow((s) => !s)} aria-label={show ? "Hide password" : "Show password"}>
        {show ? "Hide" : "Show"}
      </button>
    </div>
  );
}

export function LoginForm({ next }) {
  const [state, action, pending] = useActionState(login, null);
  return (
    <form action={action} className={styles.form} noValidate>
      <h2>Welcome back</h2>
      <p className={styles.sub}>Sign in to see your saved tables and favourite dishes.</p>
      {state?.error && <div className={styles.alert}>{state.error}</div>}
      <input type="hidden" name="next" value={next || ""} />
      <Field label="Email">
        <input name="email" type="email" autoComplete="email" required defaultValue={state?.values?.email} />
      </Field>
      <Field label="Password">
        <PasswordInput name="password" autoComplete="current-password" required />
      </Field>
      <button className="btn btn-primary" disabled={pending}>
        {pending ? "Signing in…" : "Sign in"}
      </button>
      <p className={styles.switch}>
        New here? <Link href={`/signup${next ? `?next=${encodeURIComponent(next)}` : ""}`}>Create an account</Link>
      </p>
    </form>
  );
}

export function SignupForm({ next }) {
  const [state, action, pending] = useActionState(signup, null);
  const e = state?.errors || {};
  return (
    <form action={action} className={styles.form} noValidate>
      <h2>Create your account</h2>
      <p className={styles.sub}>It takes a few seconds. No spam, ever.</p>
      {state?.error && <div className={styles.alert}>{state.error}</div>}
      <input type="hidden" name="next" value={next || ""} />
      <Field label="Your name" error={e.name}>
        <input name="name" autoComplete="name" required defaultValue={state?.values?.name} />
      </Field>
      <Field label="Email" error={e.email}>
        <input name="email" type="email" autoComplete="email" required defaultValue={state?.values?.email} />
      </Field>
      <Field label="Password" error={e.password}>
        <PasswordInput name="password" autoComplete="new-password" required minLength={8} />
      </Field>
      <button className="btn btn-primary" disabled={pending}>
        {pending ? "Creating account…" : "Create account"}
      </button>
      <p className={styles.switch}>
        Already have one? <Link href={`/login${next ? `?next=${encodeURIComponent(next)}` : ""}`}>Sign in</Link>
      </p>
    </form>
  );
}
