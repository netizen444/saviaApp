// profile.guard.ts
import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivate, Router, RouterStateSnapshot, UrlTree } from '@angular/router';
import { AuthService } from '../services/auth';
import { filter, map, Observable, take } from 'rxjs';

@Injectable({ providedIn: 'root' })

export class ProfileGuard implements CanActivate {

  constructor(private authService: AuthService, private router: Router) {}

  canActivate(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot): Observable<boolean | UrlTree> {

    return this.authService.currentUser.pipe(
      // Espera a que el usuario no sea nulo (es decir, ya se cargó)
      filter(user => user !== null),
      take(1), // Toma el primer valor y luego se completa
      map(user => {
        // Ahora que sabemos que el usuario existe, podemos verificar el perfil
        if (user?.profile?.is_complete === false) {
          // Si el perfil está incompleto, redirige a la página de onboarding
          return this.router.createUrlTree(['/profile/onboarding']);
        }
        // Si el perfil está completo o no existe, permite la navegación
        return true;
      })
    );
  }
}
