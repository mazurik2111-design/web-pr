import Filter from '../../components/Filter';
export default async function Catalog() {
 const res = await fetch('https://openlibrary.org/search.json?q=javascript&limit=12', { next: { revalidate: 3600 } });
 if (!res.ok) throw new Error('Не вдалося завантажити книги');
 const data = await res.json();
 return <section className="page"><span className="eyebrow">КОЛЕКЦІЯ</span><h1>Каталог книг</h1><p className="lead">Знайди книгу, яка надихне тебе на нові ідеї.</p><Filter books={data.docs || []}/></section>;
}
