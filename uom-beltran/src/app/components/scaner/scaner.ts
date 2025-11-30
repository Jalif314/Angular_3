import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { HttpClient } from '@angular/common/http';
import { Subscription } from 'rxjs';


import { ZXingScannerModule } from '@zxing/ngx-scanner';

@Component({
  selector: 'app-qr-scanner',
  templateUrl: './scaner.html',
  styleUrls: ['./scaner.css'],
  standalone: true,
  imports: [
    CommonModule,
    ZXingScannerModule, 
    MatButtonModule,
    MatIconModule,
    MatCardModule
  ]
})
export class QrScannerComponent implements OnInit, OnDestroy {

  hasPermission: boolean = false;
  availableDevices: MediaDeviceInfo[] = [];
  currentDevice: MediaDeviceInfo | null = null;
  scanning: boolean = false;
  scanMessage: string | null = null;
  messageType: 'success' | 'error' | null = null;
  private scannerSubscription!: Subscription;

  constructor(private http: HttpClient) {}

  ngOnInit(): void {}

  ngOnDestroy(): void {
    if (this.scannerSubscription) {
      this.scannerSubscription.unsubscribe();
    }
  }

  requestCameraPermission(): void {
    if (!navigator.mediaDevices?.getUserMedia) {
      this.showMessage('Tu navegador no soporta el acceso a la cámara.', 'error');
      return;
    }

    navigator.mediaDevices.getUserMedia({ video: true })
      .then(stream => {
        stream.getTracks().forEach(track => track.stop());
        return navigator.mediaDevices.enumerateDevices();
      })
      .then(devices => {
        this.availableDevices = devices.filter(d => d.kind === 'videoinput');
        this.hasPermission = true;
        if (this.availableDevices.length > 0) {
          this.currentDevice = this.availableDevices[0];
        } else {
          this.showMessage('No se encontraron cámaras.', 'error');
        }
      })
      .catch(err => {
        console.error('Error al acceder a la cámara:', err);
        this.hasPermission = false;
        if (err.name === 'NotAllowedError') {
          this.showMessage('Permiso de cámara denegado. Por favor, habilita el acceso en tu navegador.', 'error');
        } else if (err.name === 'NotFoundError') {
          this.showMessage('No se encontró ninguna cámara.', 'error');
        } else {
          this.showMessage('No se pudo acceder a la cámara.', 'error');
        }
      });
  }

  startScanning(): void {
    if (!this.currentDevice) {
      this.showMessage('No hay cámara disponible.', 'error');
      return;
    }
    this.scanning = true;
    this.clearMessage();
  }

 
  onCodeScanned(result: string): void {
    if (!result) return;
    this.scanning = false;
    this.scannerSubscription = this.http.post<any>('http://localhost:3000/api/scan', { qrCode: result })
      .subscribe({
        next: (response) => {
          this.showMessage(response.message || '¡QR válido! Acción registrada.', 'success');
        },
        error: (err) => {
          const msg = err.error?.message || 'QR no válido o usuario no encontrado.';
          this.showMessage(msg, 'error');
        }
      });
  }

  resetScan(): void {
    this.scanning = false;
    this.clearMessage();
  }

  showMessage(text: string, type: 'success' | 'error'): void {
    this.scanMessage = text;
    this.messageType = type;
  }

  private clearMessage(): void {
    this.scanMessage = null;
    this.messageType = null;
  }
}