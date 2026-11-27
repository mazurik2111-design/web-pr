import Link from "next/link";
import "./globals.css";

export const metadata = {
  title: "Онлайн-курси",
  description: "Каталог онлайн-курсів та реєстрація на навчання",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="uk">
      <body>
        <header className="header">
          <div className="header-inner">
            <Link href="/" className="logo">
              Онлайн-курси
            </Link>
            <nav className="nav">
              <Link href="/">Головна</Link>
              <Link href="/catalog">Каталог</Link>
              <Link href="/form">Реєстрація</Link>
            </nav>
          </div>
        </header>

        <main className="container">{children}</main>

        <footer className="footer">
          Підсумкова практична робота з Next.js · App Router
        </footer>
      </body>
    </html>
  );
}
