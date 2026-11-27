'use client';
export default function Error({ reset }: { error: Error & { digest?: string }; reset: () => void }) { return <section className="page error"><h1>Щось пішло не так 😕</h1><p>Не вдалося завантажити каталог.</p><button className="button" onClick={()=>reset()}>Спробувати ще раз</button></section> }
