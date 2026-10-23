import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { SigninRequest } from '../model/signinRequest';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { AsyncPipe, CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { Result } from 'postcss';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-signin',
  imports: [FormsModule, CommonModule, AsyncPipe],
  templateUrl: './signin.html',
  styleUrl: './signin.css',
})
export class Signin {
  http = inject(HttpClient);
  router = inject(Router);
  message = '';
  respanse$: Observable<any> | undefined;
  busy = false;

  signin: SigninRequest = {
    email: '',
    password: '',
    keepMe: false
  };
  check() {
    this.busy = true;
    this.message = '';
    this.http.post('https://localhost:7159/admins/signin', this.signin)
      .subscribe({
        next: (res) => {
          this.busy = false;
          this.router.navigateByUrl('/admins');
        },
        error: (error: HttpErrorResponse) => {
          if (error.status === 0) {
            this.message = 'لطفا ارتباط خود را با شبکه بررسی نمایید';
          } else if (error.status === 401) {
            this.message = 'آدرس الکترونیک یا کلمه عبور صحیح نیست';
            this.busy = false;
          }
        },
      });
  }
}
