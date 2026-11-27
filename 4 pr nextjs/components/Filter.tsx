'use client';
import { useState } from 'react';

type Book = { key?: string; title: string; author_name?: string[]; first_publish_year?: number; edition_count?: number };
export default function Filter({ books }: { books: Book[] }) {
 const [query, setQuery] = useState('');
 const filtered = books.filter(b => `${b.title} ${(b.author_name || []).join(' ')}`.toLowerCase().includes(query.toLowerCase()));
 return <div><div className="search"><span>⌕</span><input value={query} onChange={e => setQuery(e.target.value)} placeholder="Пошук за назвою або автором..." /></div><p className="muted">Знайдено книг: {filtered.length}</p><div className="books-grid">{filtered.map((book,i)=><article className="book-card" key={book.key || i}><div className={`cover cover-${i%5}`}><span>BOOKSPACE</span><strong>{book.title}</strong><small>{(book.author_name || ['Автор невідомий'])[0]}</small></div><div className="book-info"><h3>{book.title}</h3><p>{(book.author_name || ['Автор невідомий']).join(', ')}</p><span className="year">{book.first_publish_year || 'Рік невідомий'}</span></div></article>)}</div>{filtered.length===0&&<p>За вашим запитом нічого не знайдено.</p>}</div>
}
