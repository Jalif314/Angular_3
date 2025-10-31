import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TablaAdmComponent } from './tabla-adm';

describe('TablaAdm', () => {
  let component: TablaAdmComponent;
  let fixture: ComponentFixture<TablaAdmComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TablaAdmComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TablaAdmComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
