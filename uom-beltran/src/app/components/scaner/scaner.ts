import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router'; 

@Component({
  selector: 'app-scaner',
  standalone: true, // ← ¡IMPORTANTE!
  imports: [CommonModule, FormsModule, RouterModule], // ← agrega módulos según lo que uses
  templateUrl: './scaner.html',
  styleUrls: ['./scaner.css'] // ← "styleUrls", no "styleUrl"
})
export class Scaner {
  // Tu lógica de escaneo irá aquí
}// src/app/components/tabla-adm/tabla-adm.component.ts


