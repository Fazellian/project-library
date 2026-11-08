import { Component, inject, OnInit } from '@angular/core';
import { Observable } from 'rxjs';
import { BooksResponse } from '../../books/models/booksResponse';
import { Grid } from '../../../../+shared/+component/grid/ui/grid';
import { BorrowsService } from '../service/borrow';
import { GridColumn } from '../../../../+shared/+component/grid/model/grideColumn';

@Component({
  selector: 'app-borrows',
  imports: [Grid],
  templateUrl: './borrows.html',
  styleUrl: './borrows.css',
})
export class Borrow implements OnInit{
     borrowsService = inject(BorrowsService);

  data$: Observable<any[]> | undefined;
    columns: GridColumn[]=[
      {title:'تاریخ امانت',field:'borrowDate'},
      {title:'تاریخ بازگشت',field:'returnDate'},
    ];

  ngOnInit(): void {
    this.data$ = this.borrowsService.getList();
  }
  }

