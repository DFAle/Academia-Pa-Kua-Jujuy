import { ComponentFixture, TestBed } from '@angular/core/testing';

import { GestionAlumnos } from './gestion-alumnos';

describe('GestionAlumnos', () => {
  let component: GestionAlumnos;
  let fixture: ComponentFixture<GestionAlumnos>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [GestionAlumnos]
    })
    .compileComponents();

    fixture = TestBed.createComponent(GestionAlumnos);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
