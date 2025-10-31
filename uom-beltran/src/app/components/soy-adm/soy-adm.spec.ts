import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SoyAdm } from './soy-adm';

describe('SoyAdm', () => {
  let component: SoyAdm;
  let fixture: ComponentFixture<SoyAdm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SoyAdm]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SoyAdm);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
