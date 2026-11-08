import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Auth } from '../+pages/signin/service/auth';

export const mainInterceptor: HttpInterceptorFn = (req, next) => {
  const auth = inject (Auth);
  if (auth.accessToken && auth.accessToken!='') {
    const authToken = auth.accessToken;
    console.log(authToken);
    var clone = req.clone({
      headers: req.headers.set('Authorization', `Bearer ${authToken}`)
    });
      return next(clone);
  }

  return next(req);
};
