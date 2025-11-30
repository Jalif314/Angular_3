import { Component, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';        // ← ¡Importante!
import { FormsModule, NgForm } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-crear-cuenta',
  standalone: true,
 
  imports: [CommonModule, FormsModule, RouterLink],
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

  @ViewChild('registerForm') registerForm!: NgForm;

  constructor(private authService: AuthService, private router: Router) {}

  onRegister() {
    this.mensaje = '';
    this.registerForm.form.markAllAsTouched();

    if (this.registerForm.valid) {
      this.authService
        .register(this.nombre, this.email, this.password, this.dni, this.rol)
        .subscribe({
          next: (res) => {
            console.log('Usuario registrado:', res);
            this.mensaje = ' Cuenta creada correctamente';
            setTimeout(() => this.router.navigate(['/iniciar-sesion']), 1500);
          },
          error: (err) => {
            console.error('Error al registrar:', err);
            this.mensaje = ' Error al crear cuenta. Por favor, intenta nuevamente.';
          }
        });
    }
  }

  markAsTouched(fieldName: string) {
    const control = this.registerForm?.controls[fieldName];
    if (control) {
      control.markAsTouched();
    }
  }
}