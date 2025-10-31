import { Injectable } from '@angular/core';
import { CanActivate, ActivatedRouteSnapshot, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

@Injectable({
  providedIn: 'root'
})
export class RoleGuard implements CanActivate {

  constructor(private authService: AuthService, private router: Router) {}

  canActivate(route: ActivatedRouteSnapshot): boolean {
    const expectedRoles = route.data['roles'] as string[]; // roles permitidos
    const userRole = this.authService.getUserRole();

    if (!this.authService.isLoggedIn() || !userRole) {
      alert('Debe iniciar sesión para acceder.');
      this.router.navigate(['/iniciar-sesion']);
      return false;
    }

    if (!expectedRoles.includes(userRole)) {
      alert('No tiene permisos para acceder a esta sección.');
      this.router.navigate(['/']);
      return false;
    }

    return true;
  }
}
