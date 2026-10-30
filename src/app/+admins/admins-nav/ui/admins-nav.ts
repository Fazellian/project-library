import { Component, inject } from '@angular/core';
import { Router, RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-admins-nav',
  imports: [RouterLink,RouterOutlet],
  templateUrl: './admins-nav.html',
  styleUrl: './admins-nav.css',
})
export class AdminsNav {
  router = inject(Router);
exit() {
  sessionStorage.removeItem('accessToken');
  sessionStorage.removeItem('refreshToken');
  localStorage.removeItem('accessToken');
  this.router.navigateByUrl('/public');
}
}
