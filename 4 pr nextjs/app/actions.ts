'use server';
export type FormState = { message: string; success: boolean };
export async function submitRequest(_prevState: FormState, formData: FormData): Promise<FormState> {
 const name = String(formData.get('name') || '').trim();
 const email = String(formData.get('email') || '').trim();
 const book = String(formData.get('book') || '').trim();
 if (!name || !email || !book) return { message: 'Заповніть усі поля.', success: false };
 if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return { message: 'Введіть коректну email-адресу.', success: false };
 if (name.length < 2 || book.length < 2) return { message: 'Ім’я та назва книги мають містити не менше 2 символів.', success: false };
 return { message: `Дякуємо, ${name}! Заявку на книгу «${book}» прийнято.`, success: true };
}
