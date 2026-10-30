import { routes } from './../../app.routes';
import { inject } from '@angular/core';
import { Auth } from './../+pages/signin/service/auth';
import { CanActivateFn, Router } from '@angular/router';

export const adminsGuard: CanActivateFn = (route, state) => {
  const auth = inject(Auth);

  if (auth.accessToken == '') {
    const router = inject(Router);
    router.navigateByUrl('/public')
    return false;
  }
  return true;
};
