import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { AuthService } from '../services/auth';
import { catchError, of } from 'rxjs';
import { Router } from '@angular/router';

export const tokenInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(AuthService);

  const token = authService.getToken();
  let newRequest = req;

  if (token) {
    newRequest = req.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`,
      },
    });
  }

  return next(newRequest).pipe(
    catchError((error) => {
      // Manejo de errores (como 401 para redirigir al login)
      if (error.status === 401) {
        authService.logout();
        inject(Router).navigate(['/auth/login']);
      }
      return of(error);
    })
  );
};
