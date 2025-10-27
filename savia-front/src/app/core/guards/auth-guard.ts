import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { map, take } from 'rxjs/operators';
import { AuthService } from '../services/auth';

export const authGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  // Use the reactive currentUser observable to check for authentication state.
  return authService.currentUser.pipe(
    // take(1) ensures we only get the current value and then complete the observable.
    take(1),
    // map() transforms the emitted value into a boolean or a UrlTree.
    map(user => {
      // If a user object exists, the user is authenticated.
      if (user) {
        return true;
      }
      
      // If the user object is null, the user is not authenticated. Redirect to login.
      return router.createUrlTree(['/auth/login']);
    })
  );
};