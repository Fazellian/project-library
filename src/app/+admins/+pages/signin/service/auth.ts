import { Signin } from './../ui/signin';
import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { SigninRequest } from '../model/signinRequest';
import { environment } from '../../../../../environments/environment';
import { SigninResponse } from '../model/signinResponse';
import { WhoamiResponse } from '../model/whoAmIResponse';

@Injectable({
  providedIn: 'root',
})
export class Auth {
  constructor() {
    this.accessToken = sessionStorage.getItem('accessToken') ?? '';
    if (this.accessToken === '') {
      this.accessToken = localStorage.getItem('accessToken') ?? '';
      if (this.accessToken !== '') {
        sessionStorage.setItem('accessToken', this.accessToken);
      }
    }
  }
  http = inject(HttpClient);
  accessToken = '';
  refreshToken = '';
  check(signin: SigninRequest) {
    return this.http.post<SigninResponse>(`${environment.backend}admins/signin`, signin);
  }
  Whoami(){
    return this.http.get<WhoamiResponse>(`${environment.backend}admins/whoami`);
  }
}
