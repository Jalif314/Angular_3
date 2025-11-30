import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { UserService, User } from '../../services/user.service';
import { RouterModule } from '@angular/router'; 

@Component({
  selector: 'app-tabla-adm',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './tabla-adm.html',
  styleUrls: ['./tabla-adm.css']
})
export class TablaAdmComponent {
  users: User[] = [];
  filteredUsers: User[] = [];
  rolFilter: string = '';
  showAddModal = false;
  editingUser: User | null = null;

  newUser = {
    nombre: '',
    email: '',
    dni: '',
    rol: '',
    password: '',
  };

  constructor(private userService: UserService) {
    this.loadUsers();
  }

  loadUsers(): void {
    this.userService.getAllUsers().subscribe({
      next: (data: User[]) => {
        this.users = data;
        this.applyFilter();
      },
      error: (err: any) => {
        console.error('Error al cargar usuarios:', err);
        alert('No se pudieron cargar los usuarios.');
      }
    });
  }

  applyFilter(): void {
    if (this.rolFilter) {
      this.filteredUsers = this.users.filter(user => user.rol === this.rolFilter);
    } else {
      this.filteredUsers = [...this.users];
    }
  }

  setRoleFilter(rol: string): void {
    this.rolFilter = rol;
    this.applyFilter();
  }

  getRoleLabel(rol: string): string {
    const roles: Record<string, string> = {
      admin: 'Administración',
      alumno: 'Alumno',
      profesor: 'Profesor',
      terceros: 'Terceros',
      qr: 'Escáner'
    };
    return roles[rol] || rol;
  }

  addUser(): void {
    this.showAddModal = true;
    this.editingUser = null;
    this.newUser = {
      nombre: '',
      email: '',
      dni: '',
      rol: '',
      password: '',
    };
  }

  editUser(user: User): void {
    this.showAddModal = true;
    this.editingUser = user;
    this.newUser = {
      nombre: user.nombre,
      email: user.email,
      dni: user.dni,
      rol: user.rol,
      password: '',
    };
  }

  closeAddModal(): void {
    this.showAddModal = false;
    this.editingUser = null;
  }

  saveNewUser(form: any): void {
    if (this.editingUser) {
      // Modo EDICIÓN: no incluimos password
      const userData = {
        nombre: form.nombre,
        email: form.email,
        dni: form.dni,
        rol: form.rol
      };

      this.userService.updateUser(this.editingUser.id, userData).subscribe({
        next: (updatedUser: User) => {
          const index = this.users.findIndex(u => u.id === this.editingUser!.id);
          if (index !== -1) {
            this.users[index] = updatedUser;
            this.applyFilter();
          }
          this.closeAddModal();
          alert('Usuario actualizado correctamente');
        },
        error: (err: any) => {
          console.error('Error al actualizar usuario:', err);
          alert('No se pudo actualizar el usuario.');
        }
      });
    } else {
      // Modo CREACIÓN: incluimos password
      const userData = {
        nombre: form.nombre,
        email: form.email,
        dni: form.dni,
        rol: form.rol,
        password: form.password
      };

      this.userService.createUser(userData).subscribe({
        next: (newUser: User) => {
          this.users.push(newUser);
          this.applyFilter();
          this.closeAddModal();
          alert('Usuario creado correctamente');
        },
        error: (err: any) => {
          console.error('Error al crear usuario:', err);
          alert('No se pudo crear el usuario.');
        }
      });
    }
  }
  

  deleteUser(id: number | undefined): void {
    if (id == null) return;
    if (confirm('¿Seguro que deseas eliminar este usuario?')) {
      this.userService.deleteUser(id).subscribe({
        next: () => {
          this.users = this.users.filter(u => u.id !== id);
          this.applyFilter();
        },
        error: (err: any) => {
          console.error('Error al eliminar:', err);
          alert('No se pudo eliminar el usuario.');
        }
      });
    }
  }
}