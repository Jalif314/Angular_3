// src/app/components/tabla-inscripcion/tabla-inscripcion.component.ts
import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

// Interfaz para una inscripción
export interface Inscripcion {
  id: number;
  alumno_id: string;
  materia_id: string;
  fecha_inscripcion: string; // Ej: "2025-10-13"
  estado: string;
}

@Component({
  selector: 'app-tabla-inscripcion',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './tabla-inscripcion.html',
  styleUrls: ['./tabla-inscripcion.css']
})
export class TablaInscripcionComponent implements OnInit {
  inscripciones: Inscripcion[] = [];
  fechaFiltro: string = ''; // Fecha seleccionada para filtrar

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.loadInscripciones();
  }

  loadInscripciones(): void {
    this.http.get<Inscripcion[]>('http://localhost:3000/api/inscripciones').subscribe({
      next: (data) => this.inscripciones = data,
      error: (err) => console.error('Error al cargar inscripciones:', err)
    });
  }

  // Filtrar inscripciones por fecha
  get inscripcionesFiltradas(): Inscripcion[] {
    if (!this.fechaFiltro) {
      return this.inscripciones;
    }
    return this.inscripciones.filter(i => i.fecha_inscripcion === this.fechaFiltro);
  }

  // Limpiar filtro
  clearFilter(): void {
    this.fechaFiltro = '';
  }
}