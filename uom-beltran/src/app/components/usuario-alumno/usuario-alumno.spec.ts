import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UsuarioAlumno } from './usuario-alumno';

describe('UsuarioAlumno', () => {
  let component: UsuarioAlumno;
  let fixture: ComponentFixture<UsuarioAlumno>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UsuarioAlumno]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UsuarioAlumno);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
