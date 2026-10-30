import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { BooksResponse } from '../models/booksResponse';
import { environment } from '../../../../../environments/environment';

@Injectable({
  providedIn: 'root',
})
export class BooksService {
    http=inject(HttpClient);
  getList(){
    return this.http.get<BooksResponse[]>(environment.backend+'books/list');
  }
}
