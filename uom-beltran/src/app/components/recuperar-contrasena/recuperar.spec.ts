// src/app/components/recuperar-contrasena/recuperar-contrasena.component.spec.ts
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FormsModule } from '@angular/forms';
import { RouterTestingModule } from '@angular/router/testing';
import { of, throwError } from 'rxjs';
import { RecuperarContrasenaComponent } from './recuperar';
import { AuthService } from '../../services/auth.service';

describe('RecuperarContrasenaComponent', () => {
  let component: RecuperarContrasenaComponent;
  let fixture: ComponentFixture<RecuperarContrasenaComponent>;
  let mockAuthService: jasmine.SpyObj<AuthService>;

  beforeEach(() => {
    // Creamos un mock del servicio
    mockAuthService = jasmine.createSpyObj('AuthService', ['forgotPassword']);

    TestBed.configureTestingModule({
      imports: [
        FormsModule,
        RouterTestingModule,
        RecuperarContrasenaComponent // standalone
      ],
      providers: [
        { provide: AuthService, useValue: mockAuthService }
      ]
    });

    fixture = TestBed.createComponent(RecuperarContrasenaComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should call forgotPassword on submit with valid email', () => {
    // Arrange
    component.email = 'test@uom.edu.ar';
    mockAuthService.forgotPassword.and.returnValue(of({ message: 'OK' }));

    // Act
    component.onSubmit();

    // Assert
    expect(mockAuthService.forgotPassword).toHaveBeenCalledWith('test@uom.edu.ar');
    expect(component.success).toBeTrue();
    expect(component.loading).toBeFalse();
  });

  it('should show error if forgotPassword fails', () => {
    // Arrange
    component.email = 'test@uom.edu.ar';
    mockAuthService.forgotPassword.and.returnValue(throwError(() => new Error('Not found')));

    // Act
    component.onSubmit();

    // Assert
    expect(component.error).toBe('No se encontró una cuenta con ese email.');
    expect(component.loading).toBeFalse();
    expect(component.success).toBeFalse();
  });

  it('should not submit if email is empty', () => {
    // Arrange
    component.email = '';

    // Act
    component.onSubmit();

    // Assert
    expect(mockAuthService.forgotPassword).not.toHaveBeenCalled();
    expect(component.error).toBe('Por favor ingresa tu email');
  });
});