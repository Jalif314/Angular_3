import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
// Elimina RouterLink si no lo usas en el template
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-crear-cuenta',
  standalone: true,
  imports: [FormsModule], // ← RouterLink eliminado (opcional)
  templateUrl: './crear-cuenta.html',
  styleUrls: ['./crear-cuenta.css']
})
export class CrearCuentaComponent {
  nombre: string = '';
  dni: string = '';
  email: string = '';
  password: string = '';
  rol: string = '';
  mensaje: string = '';

  constructor(private authService: AuthService, private router: Router) {}

  onRegister() {
    // Validación adicional de rol
    if (!this.rol) {
      this.mensaje = 'Por favor, selecciona un rol';
      return;
    }

    this.authService
      .register(this.nombre, this.email, this.password, this.dni, this.rol)
      .subscribe({
        next: (res) => {
          console.log('Usuario registrado:', res);
          this.mensaje = 'Cuenta creada correctamente';
          setTimeout(() => this.router.navigate(['/iniciar-sesion']), 1500);
        },
        error: (err) => {
          console.error('Error al registrar:', err);
          this.mensaje = err.error?.message || 'Error al crear cuenta';
        }
      });
  }
}