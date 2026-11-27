"use client";

import { useActionState } from "react";
import { registerAction, type FormState } from "../actions";

const initialState: FormState = {
  success: false,
  message: "",
  errors: {},
  values: {
    fullName: "",
    email: "",
    course: "",
    motivation: "",
    agree: false,
  },
};

export default function RequestForm() {
  const [state, formAction, isPending] = useActionState(
    registerAction,
    initialState
  );

  return (
    <form action={formAction} noValidate className="form">
      <div className="field">
        <label htmlFor="fullName">Ім'я та прізвище</label>
        <input
          id="fullName"
          name="fullName"
          type="text"
          placeholder="Іван Петренко"
          defaultValue={state.values.fullName}
        />
        {state.errors.fullName && (
          <p className="error">{state.errors.fullName[0]}</p>
        )}
      </div>

      <div className="field">
        <label htmlFor="email">Email</label>
        <input
          id="email"
          name="email"
          type="email"
          placeholder="name@example.com"
          defaultValue={state.values.email}
        />
        {state.errors.email && (
          <p className="error">{state.errors.email[0]}</p>
        )}
      </div>

      <div className="field">
        <label htmlFor="course">Курс</label>
        <select id="course" name="course" defaultValue={state.values.course}>
          <option value="">— Оберіть курс —</option>
          <option value="JavaScript">JavaScript</option>
          <option value="React">React</option>
          <option value="Next.js">Next.js</option>
          <option value="Node.js">Node.js</option>
        </select>
        {state.errors.course && (
          <p className="error">{state.errors.course[0]}</p>
        )}
      </div>

      <div className="field">
        <label htmlFor="motivation">Чому хочете пройти цей курс?</label>
        <textarea
          id="motivation"
          name="motivation"
          rows={4}
          defaultValue={state.values.motivation}
        />
        {state.errors.motivation && (
          <p className="error">{state.errors.motivation[0]}</p>
        )}
      </div>

      <div className="field">
        <label className="checkbox">
          <input
            type="checkbox"
            name="agree"
            defaultChecked={state.values.agree}
          />
          Погоджуюсь на обробку персональних даних
        </label>
        {state.errors.agree && (
          <p className="error">{state.errors.agree[0]}</p>
        )}
      </div>

      <button type="submit" disabled={isPending} className="btn">
        {isPending ? "Надсилання..." : "Зареєструватися"}
      </button>

      {state.message && (
        <p
          aria-live="polite"
          className={state.success ? "success-box" : "error-box"}
        >
          {state.message}
        </p>
      )}
    </form>
  );
}
