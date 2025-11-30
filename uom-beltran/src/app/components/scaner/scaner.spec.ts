import { Component } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';

@Component({
  selector: 'app-scaner',
  template: ''
})
class Scaner {}

describe('Scaner', () => {
  let component: Scaner;
  let fixture: ComponentFixture<Scaner>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Scaner]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Scaner);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
