import RequestForm from "../components/RequestForm";

export const metadata = { title: "Реєстрація · Онлайн-курси" };

export default function FormPage() {
  return (
    <>
      <h1>Реєстрація на курс</h1>
      <p className="muted">
        Заповніть усі поля. Дані перевіряються на сервері.
      </p>
      <RequestForm />
    </>
  );
}
