type Post = {
  id: number;
};

const ukrainianPosts: Record<number, { title: string; body: string }> = {
  1: {
    title: "Як спланувати навчальний тиждень",
    body: "Запиши дедлайни та вибери три завдання, які потрібно зробити першими.",
  },
  2: {
    title: "Перший проєкт на Next.js",
    body: "Почни з однієї сторінки, яка отримує дані з API та показує їх списком.",
  },
  3: {
    title: "Навіщо потрібен Git",
    body: "Git зберігає історію змін і допомагає повернутися до попередньої версії коду.",
  },
  4: {
    title: "Як підготуватися до захисту",
    body: "Запусти проєкт і потренуйся пояснювати, звідки беруться дані та як вони з’являються на сторінці.",
  },
  5: {
    title: "Що таке API",
    body: "Через API програма може запросити дані в іншого сервісу й використати їх у себе.",
  },
  6: {
    title: "Для чого потрібен кеш",
    body: "Кеш зберігає відповідь, щоб під час наступного запиту її можна було використати повторно.",
  },
  7: {
    title: "Як перевірити сторінку",
    body: "Відкрий її у браузері та перевір, чи відображаються всі заголовки й тексти.",
  },
  8: {
    title: "Що робити, якщо API недоступний",
    body: "Покажи повідомлення про помилку й дай можливість повторити запит.",
  },
};

export default async function PostsPage() {
  const response = await fetch(
    "https://jsonplaceholder.typicode.com/posts?_limit=8",
    { cache: "no-store" }
  );

  if (!response.ok) {
    throw new Error(`Помилка завантаження (HTTP ${response.status})`);
  }

  const posts: Post[] = await response.json();

  return (
    <main style={{ maxWidth: 760, margin: "32px auto", padding: "0 16px" }}>
      <h1>Список публікацій</h1>

      {posts.map((post) => {
        const displayPost = ukrainianPosts[post.id];
        if (!displayPost) return null;

        return (
          <article key={post.id}>
            <h2>{displayPost.title}</h2>
            <p>{displayPost.body}</p>
          </article>
        );
      })}
    </main>
  );
}
