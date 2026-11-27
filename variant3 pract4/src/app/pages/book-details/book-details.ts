import { Component, OnInit } from '@angular/core'; 
import { ActivatedRoute, RouterLink } from '@angular/router';

interface Book { 
  id: number; 
  title: string; 
  author: string; 
  pages: number; }

@Component({ 
  selector: 'app-book-details', 
  standalone: true,
  imports: [RouterLink], 
  templateUrl: './book-details.html', 
  styleUrl: './book-details.css' 
}) 

export class BookDetails implements OnInit { 
  books: Book[] = [ 
    { id: 1, title: 'Енн із Зелених Дахів', author: 'Люсі Мod Монтгомері', pages: 320 }, 
    { id: 2, title: 'Енн із Ейвонлі', author: 'Люсі Мod Монтгомері', pages: 304 }, 
    { id: 3, title: 'Енн із Острова Принца Едварда', author: 'Люсі Мod Монтгомері', pages: 336 } 
  ];
  book: Book | undefined;

  constructor(private route: ActivatedRoute) {}

  ngOnInit(): void {
    this.route.params.subscribe(params => { 
      const id = Number(params['id']);
    
      this.book = this.books.find(book => book.id === id);
    });
  } 
}