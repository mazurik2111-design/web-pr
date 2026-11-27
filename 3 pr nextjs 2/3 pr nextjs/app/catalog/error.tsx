"use client";

import { useEffect } from "react";

export default function Error({error, reset}: {
  error: Error;
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="card">
      <h2>Щось пішло не так</h2>
      <p className="error">{error.message}</p>
      <button className="btn" onClick={() => reset()}>
        Спробувати ще раз
      </button>
    </div>
  );
}
