"use client";

import { useActionState } from "react";
import { submitRequest, type FormState } from "./actions";
import styles from "RequestForm.module.css";

const initialState: FormState = {
  success: false,
  message: "",
  errors: {},
  values: { fullName: "", email: "", topic: "", details: "" },
};

export default function RequestForm() {
  const [state, formAction, isPending] = useActionState(
    submitRequest,
    initialState
  );

  return (
    <form action={formAction} noValidate className={styles.form}>
      <div className={styles.field}>
        <label htmlFor="fullName">ПІБ студента</label>
        <input
          id="fullName"
          name="fullName"
          type="text"
          defaultValue={state.values.fullName}
        />
        {state.errors.fullName && (
          <p className={styles.error}>{state.errors.fullName[0]}</p>
        )}
      </div>

      <div className={styles.field}>
        <label htmlFor="email">Email</label>
        <input
          id="email"
          name="email"
          type="email"
          defaultValue={state.values.email}
        />
        {state.errors.email && (
          <p className={styles.error}>{state.errors.email[0]}</p>
        )}
      </div>

      <div className={styles.field}>
        <label htmlFor="topic">Тема консультації</label>
        <select id="topic" name="topic" defaultValue={state.values.topic}>
          <option value="">— Оберіть тему —</option>
          <option value="HTML">HTML</option>
          <option value="CSS">CSS</option>
          <option value="Next.js">Next.js</option>
        </select>
        {state.errors.topic && (
          <p className={styles.error}>{state.errors.topic[0]}</p>
        )}
      </div>

      <div className={styles.field}>
        <label htmlFor="details">Запитання до викладача</label>
        <textarea
          id="details"
          name="details"
          rows={5}
          defaultValue={state.values.details}
        />
        {state.errors.details && (
          <p className={styles.error}>{state.errors.details[0]}</p>
        )}
      </div>

      <button type="submit" disabled={isPending} className={styles.button}>
        {isPending ? "Надсилання..." : "Надіслати"}
      </button>

      <p
        aria-live="polite"
        className={state.success ? styles.success : styles.message}
      >
        {state.message}
      </p>
    </form>
  );
}
