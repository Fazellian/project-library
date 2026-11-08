import { Auth } from './../../+pages/signin/service/auth';
import { Component, inject, OnInit } from '@angular/core';
import { Router, RouterLink, RouterOutlet } from '@angular/router';
import { Observable } from 'rxjs';
import { WhoamiResponse } from '../../+pages/signin/model/whoAmIResponse';

@Component({
  selector: 'app-admins-nav',
  imports: [RouterLink,RouterOutlet],
  templateUrl: './admins-nav.html',
  styleUrl: './admins-nav.css',
})
export class AdminsNav implements OnInit {
 auth = inject(Auth);

  whoami$:Observable<WhoamiResponse>|undefined;

  ngOnInit(): void {
    this.whoami$=this.auth.Whoami();
  }
  router = inject(Router);
exit() {
  sessionStorage.removeItem('accessToken');
  sessionStorage.removeItem('refreshToken');
  localStorage.removeItem('accessToken');
  this.router.navigateByUrl('/public');
}
}
