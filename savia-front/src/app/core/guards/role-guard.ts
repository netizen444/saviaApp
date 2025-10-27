import { inject } from '@angular/core';
import { CanActivateFn, ActivatedRouteSnapshot, RouterStateSnapshot, Router } from '@angular/router';
import { map, take } from 'rxjs/operators';
import { AuthService } from '../services/auth';

export const roleGuard: CanActivateFn = (route: ActivatedRouteSnapshot, state: RouterStateSnapshot) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  const requiredRoles = route.data['roles'] as Array<string>;

  // This check now assumes the user is logged in, thanks to the authGuard
  return authService.currentUser.pipe(
    take(1),
    map(user => {
      // It's safe to access user.roles now because authGuard already ran
      const userHasRequiredRole = user!.roles?.some(
        userRole => requiredRoles.includes(userRole.name)
      ) ?? false;

      return userHasRequiredRole
        ? true
        : router.createUrlTree(['/access-denied']);
    })
  );
};