// src/app/components/recuperar-contrasena/recuperar-contrasena.component.ts
import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterLink, Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-recuperar-contrasena',
  standalone: true,
  imports: [FormsModule, RouterLink],
  templateUrl: './recuperar.html',
  styleUrls: ['./recuperar.css']
})
export class RecuperarContrasenaComponent {
  email = '';
  loading = false;
  success = false;
  mensajeError: string = '';
  error = '';

  constructor(private auth: AuthService, private router: Router) {}

  onSubmit() {
    if (!this.email) {
      this.error = 'Por favor ingresa tu email';
      return;
    }

    this.loading = true;
    this.error = '';

    this.auth.forgotPassword(this.email).subscribe({
      next: () => {
        this.loading = false;
        this.success = true;
        // Opcional: redirigir después de 3 segundos
        setTimeout(() => {
          this.router.navigate(['/iniciar-sesion']);
        }, 3000);
      },
      error: (err) => {
        this.loading = false;
        this.error = 'No se encontró una cuenta con ese email.';
        console.error(err);
      }
    });
  }
}