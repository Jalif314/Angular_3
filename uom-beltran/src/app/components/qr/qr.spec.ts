import { ComponentFixture, TestBed } from '@angular/core/testing';
import { QrComponent } from './qr';  //  Import correcto

describe('QrComponent', () => {
  let component: QrComponent;
  let fixture: ComponentFixture<QrComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [QrComponent]  //  Declaración correcta
    })
    .compileComponents();

    fixture = TestBed.createComponent(QrComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
