// src/app/app.routes.ts

import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () => import('./components/inicio/inicio').then(m => m.Inicio)
  },
  {
    path: 'escaner',
    loadComponent: () => import('./components/scaner/scaner').then(m => m.QrScannerComponent)
  },
  {
    path: 'soy-adm',
    loadComponent: () => import('./components/soy-adm/soy-adm').then(m => m.SoyAdm)
  },
  {
    path: 'usuarios',
    loadComponent: () => import('./components/tabla-adm/tabla-adm').then(m => m.TablaAdmComponent)
  },

   {
    path: 'tabla-inscripcion',
    loadComponent: () => import('./components/tabla-inscripcion/tabla-inscripcion').then(m => m.TablaInscripcionComponent)
  },

  {
    path: 'institucional',
    loadComponent: () => import('./components/tabla-institucional/tabla-institucional').then(m => m.InstitucionalComponent)
  },
  {
    path: 'usuario-alumno',
    loadComponent: () => import('./components/usuario-alumno/usuario-alumno').then(m => m.UsuarioAlumno)
  },
  {
    path: 'iniciar-sesion',
    loadComponent: () => import('./components/iniciar-sesion/iniciar-sesion').then(m => m.IniciarSesionComponent)
  },
  {
    path: 'crear-cuenta',
    loadComponent: () => import('./components/crear-cuenta/crear-cuenta').then(m => m.CrearCuentaComponent)
  },
  {
    path: 'recuperar-contrasena',
    loadComponent: () => import('./components/recuperar-contrasena/recuperar').then(m => m.RecuperarContrasenaComponent)
  },
  {
    path: 'qr',
    loadComponent: () => import('./components/qr/qr').then(m => m.QrComponent)
  },
  {
    path: 'contacto',
    loadComponent: () => import('./components/contacto/contacto').then(m => m.Contacto)
  },
  
  { path: '**', redirectTo: '' }
];