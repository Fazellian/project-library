import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { SigninRequest } from '../model/signinRequest';
import { HttpClient, HttpErrorResponse } from '@angular/common/http';
import { AsyncPipe, CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { Result } from 'postcss';
import { Observable } from 'rxjs';
import { Auth } from '../service/auth';

@Component({
  selector: 'app-signin',
  imports: [FormsModule, CommonModule, AsyncPipe],
  templateUrl: './signin.html',
  styleUrl: './signin.css',
})
export class Signin {
  auth = inject(Auth);
  router = inject(Router);
  message = signal ('');
  respanse$: Observable<any> | undefined;
  busy = signal(false);

  signin: SigninRequest = {
    email: '',
    password: '',
    keepMe: false
  };
  check() {
    this.busy.set(true);
    this.auth.check(this.signin)
      .subscribe({
        next: (res) => {
          this.auth.accessToken=res.accessToken;
          this.auth.refreshToken = res.refreshToken;
          sessionStorage.setItem('accessToken',this.auth.accessToken)
          if(this.signin.keepMe){
            localStorage.setItem('accessToken',this.auth.accessToken)
          }

          this.busy.set(false);
          this.router.navigateByUrl('/admins');
        },
        error: (error: HttpErrorResponse) => {
          this.busy.set(false);
          if (error.status === 0) {
            this.message.set ('لطفا ارتباط خود را با شبکه بررسی نمایید');
          } else if (error.status === 401) {
            this.message.set('آدرس الکترونیک یا کلمه عبور صحیح نیست');
          }
        },
      });
  }
}
