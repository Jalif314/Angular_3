import { Component, OnInit } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

// Interfaces
export interface Materia {
  id: number;
  nombre: string;
  carrera_id: number;
  turno_id: number;
  anio: number; 
}

export interface Turno {
  id: number;
  nombre: string;
}

@Component({
  selector: 'app-institucional',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './tabla-institucional.html',
  styleUrls: ['./tabla-institucional.css']
})
export class InstitucionalComponent implements OnInit {
  materias: Materia[] = [];
  turnos: Turno[] = [];

  // 🔹 Nueva propiedad para el filtro
  anioFilter: number | null = null;

  // Modal de materia
  showMateriaModal = false;
  editingMateria = false;
  newMateria: Materia = {
    id: 0,
    nombre: '',
    carrera_id: 0,
    turno_id: 0,
    anio: 0
  };

  // Modal de turno
  showTurnoModal = false;
  editingTurno = false;
  newTurno: Turno = {
    id: 0,
    nombre: ''
  };

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.loadMaterias();
    this.loadTurnos();
  }

  loadMaterias(): void {
    this.http.get<Materia[]>('http://localhost:3000/api/materias').subscribe({
      next: (data) => this.materias = data,
      error: (err) => console.error('Error al cargar materias:', err)
    });
  }

  loadTurnos(): void {
    this.http.get<Turno[]>('http://localhost:3000/api/turnos').subscribe({
      next: (data) => this.turnos = data,
      error: (err) => console.error('Error al cargar turnos:', err)
    });
  }

  addMateria(): void {
    this.editingMateria = false;
    this.newMateria = { id: 0, nombre: '', carrera_id: 0, turno_id: 0, anio: 0 };
    this.showMateriaModal = true;
  }

  editMateria(materia: Materia): void {
    this.editingMateria = true;
    this.newMateria = { ...materia };
    this.showMateriaModal = true;
  }

  saveMateria(): void {
    if (this.editingMateria) {
      this.http.put<Materia>(`http://localhost:3000/api/materias/${this.newMateria.id}`, this.newMateria)
        .subscribe({
          next: (updatedMateria) => {
            const index = this.materias.findIndex(m => m.id === updatedMateria.id);
            if (index !== -1) this.materias[index] = updatedMateria;
            this.closeMateriaModal();
          },
          error: (err) => console.error('Error al actualizar materia:', err)
        });
    } else {
      this.http.post<Materia>('http://localhost:3000/api/materias', this.newMateria)
        .subscribe({
          next: (newMateria) => {
            this.materias.push(newMateria);
            this.closeMateriaModal();
          },
          error: (err) => console.error('Error al crear materia:', err)
        });
    }
  }

  deleteMateria(id: number): void {
    if (confirm('¿Seguro que deseas eliminar esta materia?')) {
      this.http.delete(`http://localhost:3000/api/materias/${id}`).subscribe({
        next: () => this.materias = this.materias.filter(m => m.id !== id),
        error: (err) => console.error('Error al eliminar materia:', err)
      });
    }
  }

  closeMateriaModal(): void {
    this.showMateriaModal = false;
  }

  addTurno(): void {
    this.editingTurno = false;
    this.newTurno = { id: 0, nombre: '' };
    this.showTurnoModal = true;
  }

  editTurno(turno: Turno): void {
    this.editingTurno = true;
    this.newTurno = { ...turno };
    this.showTurnoModal = true;
  }

  saveTurno(): void {
    if (this.editingTurno) {
      this.http.put<Turno>(`http://localhost:3000/api/turnos/${this.newTurno.id}`, this.newTurno)
        .subscribe({
          next: (updatedTurno) => {
            const index = this.turnos.findIndex(t => t.id === updatedTurno.id);
            if (index !== -1) this.turnos[index] = updatedTurno;
            this.closeTurnoModal();
          },
          error: (err) => console.error('Error al actualizar turno:', err)
        });
    } else {
      this.http.post<Turno>('http://localhost:3000/api/turnos', this.newTurno)
        .subscribe({
          next: (newTurno) => {
            this.turnos.push(newTurno);
            this.closeTurnoModal();
          },
          error: (err) => console.error('Error al crear turno:', err)
        });
    }
  }

  deleteTurno(id: number): void {
    if (confirm('¿Seguro que deseas eliminar este turno?')) {
      this.http.delete(`http://localhost:3000/api/turnos/${id}`).subscribe({
        next: () => this.turnos = this.turnos.filter(t => t.id !== id),
        error: (err) => console.error('Error al eliminar turno:', err)
      });
    }
  }

  closeTurnoModal(): void {
    this.showTurnoModal = false;
  }

  // 🔹 NUEVOS MÉTODOS Y GETTERS 👇
  setAnioFilter(anio: number | null): void {
    this.anioFilter = anio;
  }

  get materiasFiltradas(): Materia[] {
    if (this.anioFilter === null) {
      return this.materias;
    }
    return this.materias.filter(m => m.anio === this.anioFilter);
  }

  get aniosUnicos(): number[] {
    const anios = this.materias.map(m => m.anio);
    return [...new Set(anios)].sort((a, b) => a - b);
  }
}