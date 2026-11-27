import RequestForm from "./RequestForm";

export default function Page() {
  return (
    <main style={{ padding: "40px 16px" }}>
      <h1 style={{ textAlign: "center", marginBottom: 24 }}>
        Запис на консультацію
      </h1>
      <RequestForm />
    </main>
  );
}
