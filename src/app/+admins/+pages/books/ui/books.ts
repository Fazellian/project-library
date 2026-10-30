import { Component, inject, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
import { BooksResponse } from '../models/booksResponse';
import { AsyncPipe, JsonPipe } from '@angular/common';
import { BooksService } from '../service/books-service';

@Component({
  selector: 'app-books',
  imports: [AsyncPipe,JsonPipe],
  templateUrl: './books.html',
  styleUrl: './books.css',
})
export class Books implements OnInit {
  booksService=inject(BooksService);

  data$:Observable<BooksResponse[]>|undefined;

  ngOnInit(): void {
    this.data$=this.booksService.getList();
  }

}
