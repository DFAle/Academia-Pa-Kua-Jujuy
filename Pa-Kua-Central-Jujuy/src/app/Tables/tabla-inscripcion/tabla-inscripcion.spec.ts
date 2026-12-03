import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TablaInscripcion } from './tabla-inscripcion';

describe('TablaInscripcion', () => {
  let component: TablaInscripcion;
  let fixture: ComponentFixture<TablaInscripcion>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TablaInscripcion]
    })
    .compileComponents();

    fixture = TestBed.createComponent(TablaInscripcion);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
