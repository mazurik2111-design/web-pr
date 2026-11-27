import Filter from "../components/Filter";

export const metadata = { title: "Каталог · Онлайн-курси" };

export type Course = {
  id: number;
  userId: number;
  title: string;
  body: string;
};

export default async function CatalogPage() {
  const response = await fetch(
    "https://jsonplaceholder.typicode.com/posts?_limit=30",
    { next: { revalidate: 60 } }
  );

  if (!response.ok) {
    throw new Error(
      `Не вдалося завантажити курси (статус ${response.status})`
    );
  }

  const courses: Course[] = await response.json();

  return (
    <>
      <h1>Каталог курсів</h1>
      <p className="muted">
        Усього доступно курсів: <strong>{courses.length}</strong>
      </p>
      <Filter courses={courses} />
    </>
  );
}
