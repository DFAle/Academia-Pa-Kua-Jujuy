import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MaestrosClases } from './maestros-clases';

describe('MaestrosClases', () => {
  let component: MaestrosClases;
  let fixture: ComponentFixture<MaestrosClases>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MaestrosClases]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MaestrosClases);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
