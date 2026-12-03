import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RegisterInscripcion } from './register-inscripcion';

describe('RegisterInscripcion', () => {
  let component: RegisterInscripcion;
  let fixture: ComponentFixture<RegisterInscripcion>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RegisterInscripcion]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RegisterInscripcion);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
