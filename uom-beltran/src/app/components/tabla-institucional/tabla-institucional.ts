import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { MateriaService, Materia } from '../../services/materia.service';
import { TurnoService, Turno } from '../../services/turno.service';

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

  // Filtro por año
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

  constructor(
    private materiaService: MateriaService,
    private turnoService: TurnoService
  ) {}

  ngOnInit(): void {
    this.loadMaterias();
    this.loadTurnos();
  }

  loadMaterias(): void {
    this.materiaService.getAllMaterias().subscribe({
      next: (data) => {
        this.materias = data;
      },
      error: (err) => {
        console.error('Error al cargar materias:', err);
        alert('No se pudieron cargar las materias.');
      }
    });
  }

  loadTurnos(): void {
    this.turnoService.getAllTurnos().subscribe({
      next: (data) => {
        this.turnos = data;
      },
      error: (err) => {
        console.error('Error al cargar turnos:', err);
        alert('No se pudieron cargar los turnos.');
      }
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
      const materiaData = {
        nombre: this.newMateria.nombre,
        carrera_id: this.newMateria.carrera_id,
        turno_id: this.newMateria.turno_id,
        anio: this.newMateria.anio
      };
      this.materiaService.updateMateria(this.newMateria.id, materiaData).subscribe({
        next: (updatedMateria) => {
          const index = this.materias.findIndex(m => m.id === updatedMateria.id);
          if (index !== -1) this.materias[index] = updatedMateria;
          this.closeMateriaModal();
          alert('Materia actualizada correctamente');
        },
        error: (err) => {
          console.error('Error al actualizar materia:', err);
          alert('No se pudo actualizar la materia.');
        }
      });
    } else {
      const materiaData = {
        nombre: this.newMateria.nombre,
        carrera_id: this.newMateria.carrera_id,
        turno_id: this.newMateria.turno_id,
        anio: this.newMateria.anio
      };
      this.materiaService.createMateria(materiaData).subscribe({
        next: (newMateria) => {
          this.materias.push(newMateria);
          this.closeMateriaModal();
          alert('Materia creada correctamente');
        },
        error: (err) => {
          console.error('Error al crear materia:', err);
          alert('No se pudo crear la materia.');
        }
      });
    }
  }

  deleteMateria(id: number): void {
    if (confirm('¿Seguro que deseas eliminar esta materia?')) {
      this.materiaService.deleteMateria(id).subscribe({
        next: () => {
          this.materias = this.materias.filter(m => m.id !== id);
        },
        error: (err) => {
          console.error('Error al eliminar materia:', err);
          alert('No se pudo eliminar la materia.');
        }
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
      this.turnoService.updateTurno(this.newTurno.id, { nombre: this.newTurno.nombre }).subscribe({
        next: (updatedTurno) => {
          const index = this.turnos.findIndex(t => t.id === updatedTurno.id);
          if (index !== -1) this.turnos[index] = updatedTurno;
          this.closeTurnoModal();
          alert('Turno actualizado correctamente');
        },
        error: (err) => {
          console.error('Error al actualizar turno:', err);
          alert('No se pudo actualizar el turno.');
        }
      });
    } else {
      this.turnoService.createTurno({ nombre: this.newTurno.nombre }).subscribe({
        next: (newTurno) => {
          this.turnos.push(newTurno);
          this.closeTurnoModal();
          alert('Turno creado correctamente');
        },
        error: (err) => {
          console.error('Error al crear turno:', err);
          alert('No se pudo crear el turno.');
        }
      });
    }
  }

  deleteTurno(id: number): void {
    if (confirm('¿Seguro que deseas eliminar este turno?')) {
      this.turnoService.deleteTurno(id).subscribe({
        next: () => {
          this.turnos = this.turnos.filter(t => t.id !== id);
        },
        error: (err) => {
          console.error('Error al eliminar turno:', err);
          alert('No se pudo eliminar el turno.');
        }
      });
    }
  }

  closeTurnoModal(): void {
    this.showTurnoModal = false;
  }

  // Filtros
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