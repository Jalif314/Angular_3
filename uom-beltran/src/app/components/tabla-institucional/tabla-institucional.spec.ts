import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TablaInstitucional } from './tabla-institucional';

describe('TablaInstitucional', () => {
  let component: TablaInstitucional;
  let fixture: ComponentFixture<TablaInstitucional>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TablaInstitucional]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TablaInstitucional);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
