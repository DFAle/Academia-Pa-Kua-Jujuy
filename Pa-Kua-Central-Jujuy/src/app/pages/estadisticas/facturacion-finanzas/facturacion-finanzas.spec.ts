import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FacturacionFinanzasComponent } from './facturacion-finanzas';

describe('FacturacionFinanzasComponent', () => {
  let component: FacturacionFinanzasComponent;
  let fixture: ComponentFixture<FacturacionFinanzasComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FacturacionFinanzasComponent]
    })
      .compileComponents();

    fixture = TestBed.createComponent(FacturacionFinanzasComponent);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
