// src/app/components/qr/qr.component.ts
import { Component, NgZone } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule, Router } from '@angular/router';
import { QRCodeComponent } from 'angularx-qrcode';
import { AuthService } from '../../services/auth.service'; 

@Component({
  selector: 'app-scaner',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    RouterModule,
    QRCodeComponent
  ],
  templateUrl: './qr.html',
  styleUrls: ['./qr.css']
})
export class QrComponent {
  qrValue = 'https://www.institutobeltran.edu.ar';
  tiempoRestante = 10;
  rutaVolver = '/escaner'; 

  constructor(
    private ngZone: NgZone,
    private authService: AuthService, 
    private router: Router 
  ) {
    // Obtén el rol del usuario logueado
    const rol = this.authService.getUserRole();
    
    // Define la ruta de "Volver" según el rol
    switch (rol) {
      case 'alumno':
        this.rutaVolver = '/usuario-alumno';
        break;
      case 'profesor':
        this.rutaVolver = '/usuario-alumno';
        break;
      case 'admin':
        this.rutaVolver = '/soy-adm';
        break;
      case 'terceros':
        this.rutaVolver = '/usuario-alumno';
        break;
  
      default:
        this.rutaVolver = '/qr';
    }

    // Si no hay usuario logueado, redirige al login
    if (!rol) {
      this.router.navigate(['/iniciar-sesion']);
      return;
    }

    // Inicia el contador
    setInterval(() => {
      this.ngZone.run(() => {
        this.tiempoRestante--;
        if (this.tiempoRestante <= 0) {
          this.tiempoRestante = 10;
          this.qrValue = `https://www.institutobeltran.edu.ar?t=${Date.now()}`;
        }
        console.log('Tiempo restante:', this.tiempoRestante);
      });
    }, 1000);
  }
}