import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { BooksResponse } from '../../../+admins/+pages/books/models/booksResponse';
import { environment } from '../../../../environments/environment';

export class Crud<T> {
     http=inject(HttpClient);
     prefix ='';
  getList(){
    return this.http.get<T[]>(
      environment.backend+this.prefix+'/list'
    );
  }

}
