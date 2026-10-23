import { Signin } from './../ui/signin';
import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { SigninRequest } from '../model/signinRequest';

@Injectable({
  providedIn: 'root',
})
export class Auth {
  http=inject(HttpClient);
  check(signin:SigninRequest){
     return this.http.post('https://localhost:7159/admins/signin', signin);

  }
}
