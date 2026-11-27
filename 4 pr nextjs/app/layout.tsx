import type { Metadata } from 'next';
import Link from 'next/link';
import './globals.css';

export const metadata: Metadata = { title: 'BookSpace | Електронна бібліотека', description: 'Електронна бібліотека — пошук та заявки на книги' };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="uk"><body><header className="header"><div className="nav-wrap"><Link className="logo" href="/">📚 BookSpace</Link><nav><Link href="/">Головна</Link><Link href="/catalog">Каталог</Link><Link href="/form">Заявка</Link></nav></div></header><main>{children}</main><footer>BookSpace · Електронна бібліотека</footer></body></html>;
}
