'use client';
import { useActionState } from 'react';
import { submitRequest, type FormState } from '../app/actions';
const initialState: FormState = { message: '', success: false };
export default function RequestForm(){ const [state, action, pending] = useActionState(submitRequest, initialState); return <form action={action} className="request-form"><label>Ваше ім’я<input name="name" type="text" placeholder="Як до вас звертатися?" required minLength={2}/></label><label>Email<input name="email" type="email" placeholder="example@email.com" required/></label><label>Назва книги<input name="book" type="text" placeholder="Яку книгу бажаєте?" required minLength={2}/></label><button className="button" disabled={pending}>{pending?'Надсилання…':'Надіслати заявку ↗'}</button>{state.message&&<p className={state.success?'success-message':'error-message'}>{state.message}</p>}</form> }
