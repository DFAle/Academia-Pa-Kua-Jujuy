import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PagosMorosidad } from './pagos-morosidad';

describe('PagosMorosidad', () => {
  let component: PagosMorosidad;
  let fixture: ComponentFixture<PagosMorosidad>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PagosMorosidad]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PagosMorosidad);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
