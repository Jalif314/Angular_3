// src/app/components/iniciar-sesion/iniciar-sesion.component.ts
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink, Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-iniciar-sesion',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './iniciar-sesion.html',
  styleUrls: ['./iniciar-sesion.css']
})


export class IniciarSesionComponent {
  usuario: string = '';
  password: string = '';
  mensajeError: string = '';

  constructor(private authService: AuthService, private router: Router) {}

  onLogin() {
    this.authService.login(this.usuario, this.password).subscribe({
      next: (res) => {
        console.log('Inicio de sesión exitoso ', res);
        // Redirigir según el rol
        const rol = res.user.rol;
        if (rol === 'admin') {
          this.router.navigate(['/soy-adm']);
        } else {
          this.router.navigate(['/usuario-alumno']);
        }
      },
      error: (err) => {
        console.error(err);
        this.mensajeError = err.error?.message || 'Error al iniciar sesión';
      },
    });
  }
}
