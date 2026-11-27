"use client";

import { useRouter } from "next/navigation";
import { startTransition } from "react";

export default function PostsError({ reset }: { reset: () => void }) {
  const router = useRouter();

  function tryAgain() {
    startTransition(() => {
      router.refresh();
      reset();
    });
  }

  return (
    <main>
      <p role="alert">Не вдалося отримати дані.</p>
      <button type="button" onClick={tryAgain}>Спробувати ще раз</button>
    </main>
  );
}
