import Link from "next/link";

export const metadata = { title: "Головна · Онлайн-курси" };

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <h1>Навчайтесь онлайн у зручному темпі</h1>
        <p>
          Переглядайте каталог курсів, шукайте потрібний за назвою, обирайте
          рівень складності та реєструйтесь на навчання за кілька хвилин.
        </p>
        <div className="hero-buttons">
          <Link href="/catalog" className="btn">
            Переглянути каталог
          </Link>
          <Link href="/form" className="btn btn-secondary">
            Зареєструватися
          </Link>
        </div>
      </section>

      <section className="features">
        <div className="card">
          <h3>Каталог</h3>
          <p>Список курсів завантажується із зовнішнього API на сервері.</p>
        </div>
        <div className="card">
          <h3>Пошук і фільтр</h3>
          <p>Швидкий пошук за назвою та фільтрація за рівнем складності.</p>
        </div>
        <div className="card">
          <h3>Реєстрація</h3>
          <p>Форма з перевіркою даних на сервері через Server Action.</p>
        </div>
      </section>
    </>
  );
}
