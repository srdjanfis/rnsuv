import { HttpInterceptorFn } from '@angular/common/http';

export const stockInterceptorInterceptor: HttpInterceptorFn = (req, next) => {
  const token = localStorage.getItem('token');
  if(token){
    const authReq = req.clone({
      headers: req.headers.set('X-AUTH-HEADER', token),
    });
    return next(authReq);
  }
  return next(req);
};
