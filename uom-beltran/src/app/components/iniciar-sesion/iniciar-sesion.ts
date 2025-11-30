import { Component, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, NgForm } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-iniciar-sesion',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  templateUrl: './iniciar-sesion.html',
  styleUrls: ['./iniciar-sesion.css']
})
export class IniciarSesionComponent {
  usuario: string = '';
  password: string = '';
  mensajeError: string = '';

  @ViewChild('loginForm') loginForm!: NgForm;

  constructor(private authService: AuthService, private router: Router) {}

  onLogin() {
    //  1. Limpiar mensaje anterior
    this.mensajeError = '';

    //  2. Marcar todos los campos como "touched" para mostrar errores si están vacíos
    this.loginForm.form.markAllAsTouched();

    // 3. Validar que el formulario sea válido (campos no vacíos)
    if (this.loginForm.valid) {
      //  4. Llamar al servicio solo si los campos están completos
      this.authService.login(this.usuario, this.password).subscribe({
        next: (res) => {
          const rol = res.user?.rol;
          if (rol === 'admin') {
            this.router.navigate(['/soy-adm']);
          } else {
            this.router.navigate(['/usuario-alumno']);
          }
        },
        error: () => {
          //  Mensaje si usuario/contraseña son incorrectos
          this.mensajeError = 'Usuario o contraseña incorrectos.';
        }
      });
    }
    // ❌ Si el formulario no es válido, los mensajes por campo ya se muestran
    // gracias a la lógica en el HTML (con touched/submitted)
  }

  // Método reusable para marcar un campo como "tocado"
  markAsTouched(fieldName: string) {
    const control = this.loginForm?.controls[fieldName];
    if (control) {
      control.markAsTouched();
    }
  }
}