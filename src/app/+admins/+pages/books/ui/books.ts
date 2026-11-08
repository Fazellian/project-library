import { GridColumn } from './../../../../+shared/+component/grid/model/grideColumn';
import { Grid } from './../../../../+shared/+component/grid/ui/grid';
import { Component, inject, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
import { BooksResponse } from '../models/booksResponse';
import { AsyncPipe, JsonPipe } from '@angular/common';
import { BooksService } from '../service/books-service';

@Component({
  selector: 'app-books',
  imports: [AsyncPipe,JsonPipe,Grid],
  templateUrl: './books.html',
  styleUrl: './books.css',
})
export class Books implements OnInit {
  booksService=inject(BooksService);

  data$:Observable<BooksResponse[]>|undefined;
  columns: GridColumn[]=[
    {title:'عنوان',field:'title'},
    {title:'نویسنده',field:'writer'},
    {title:'قیمت',field:'price'}
  ]

  ngOnInit(): void {
    this.data$=this.booksService.getList();
  }

}
