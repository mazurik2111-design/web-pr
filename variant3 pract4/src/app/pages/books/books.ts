import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';

interface Book {
  id: number;
  title: string;
  author: string;
  pages: number;
}

@Component({
  selector: 'app-books',
  standalone: true,
  imports: [RouterLink],
  templateUrl: './books.html',
  styleUrl: './books.css'
})
export class Books {
  books: Book[] = [
    {
      id: 1,
      title: 'Енн із Зелених Дахів',
      author: 'Люсі Мod Монтгомері',
      pages: 320
    },
    {
      id: 2,
      title: 'Енн із Ейвонлі',
      author: 'Люсі Мod Монтгомері',
      pages: 304
    },
    {
      id: 3,
      title: 'Енн із Острова Принца Едварда',
      author: 'Люсі Мod Монтгомері',
      pages: 336
    }
  ];
}