"use client";

import { useState } from "react";

type Course = {
  id: number;
  userId: number;
  title: string;
  body: string;
};

function getLevel(userId: number) {
  if (userId === 1) return "Початковий";
  if (userId === 2) return "Середній";
  return "Просунутий";
}

export default function Filter({ courses }: { courses: Course[] }) {
  const [query, setQuery] = useState("");
  const [level, setLevel] = useState("Усі");
  const [openId, setOpenId] = useState<number | null>(null);
  const [favorites, setFavorites] = useState<number[]>([]);

  const filtered = courses.filter((course) => {
    const matchesTitle = course.title
      .toLowerCase()
      .includes(query.trim().toLowerCase());
    const matchesLevel = level === "Усі" || getLevel(course.userId) === level;
    return matchesTitle && matchesLevel;
  });

  function toggleFavorite(id: number) {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  }

  return (
    <>
      <div className="toolbar">
        <input
          className="search"
          type="text"
          placeholder="Пошук курсу за назвою..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <select
          className="select"
          value={level}
          onChange={(e) => setLevel(e.target.value)}
        >
          <option>Усі</option>
          <option>Початковий</option>
          <option>Середній</option>
          <option>Просунутий</option>
        </select>
      </div>

      <p className="muted">
        Знайдено: <strong>{filtered.length}</strong> · В обраному:{" "}
        <strong>{favorites.length}</strong>
      </p>

      {filtered.length === 0 && (
        <div className="card">Нічого не знайдено. Змініть пошуковий запит.</div>
      )}

      {filtered.map((course) => {
        const isOpen = openId === course.id;
        const isFavorite = favorites.includes(course.id);

        return (
          <article key={course.id} className="card">
            <div className="card-top">
              <h3>{course.title}</h3>
              <span className="badge">{getLevel(course.userId)}</span>
            </div>

            {isOpen && <p className="muted">{course.body}</p>}

            <div className="card-actions">
              <button
                className="btn btn-small btn-secondary"
                onClick={() => setOpenId(isOpen ? null : course.id)}
              >
                {isOpen ? "Сховати опис" : "Детальніше"}
              </button>
              <button
                className="btn btn-small"
                onClick={() => toggleFavorite(course.id)}
              >
                {isFavorite ? "В обраному" : "В обране"}
              </button>
            </div>
          </article>
        );
      })}
    </>
  );
}
