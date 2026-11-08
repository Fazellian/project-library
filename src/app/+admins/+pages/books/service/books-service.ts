import { BooksResponse } from './../models/booksResponse';
import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../../../../environments/environment';
import { Crud } from '../../../../+shared/+Services/crud/crud';

@Injectable({
  providedIn: 'root',
})
export class BooksService extends Crud<BooksResponse> {
  override prefix= 'books';
}
