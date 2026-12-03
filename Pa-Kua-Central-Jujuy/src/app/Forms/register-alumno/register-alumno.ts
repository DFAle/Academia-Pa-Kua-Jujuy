import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Alumno } from '../../models/alumno/alumno';
import { AlumnoService } from '../../services/alumnoService/alumno-service';
import { FormsModule } from '@angular/forms';
import { Tutor } from '../../models/tutor/tutor';
import { EstadoPago } from '../../models/estadoPago/estado-pago';
import { CommonModule } from '@angular/common';


@Component({
  selector: 'app-register-alumno',
  imports: [FormsModule, CommonModule],
  templateUrl: './register-alumno.html',
  styleUrl: './register-alumno.css',
})
export class RegisterAlumno {
  accion!: string;
  alumno!: Alumno;
  tutor!: Tutor;
  constructor(private activatedRoute: ActivatedRoute,private router: Router,private serviceAlumno: AlumnoService,
  ) {
    this.alumno = new Alumno();
    this.alumno.esMenor = false; // Inicializamos en false por defecto
    this.tutor = new Tutor();
  }
  ngOnInit(): void {
    this.activatedRoute.params.subscribe((params) => {
      if (params['id'] == '0') {
        this.accion = 'new';
      } else {
        this.accion = 'update';
        this.cargarAlumno(params['id']);
      }
    });
  }

  agregarAlumno(): void {
    // 1. Generamos un ID temporal (ya que estás trabajando con un array en memoria)
    this.alumno._id = (this.serviceAlumno.getAlumnos().length + 1).toString();

    // 2. Si aún no conectaste la columna derecha de pagos, le damos un estado por defecto para que no rompa la tabla
    if (!this.alumno.estaPago) {
      this.alumno.estaPago = new EstadoPago('Activo Regular');
    }

    // 3. Evaluamos si es menor de edad para vincular o limpiar el tutor
    if (this.alumno.esMenor) {
      this.alumno.tutor = this.tutor;
    } else {
      this.alumno.tutor = undefined;
    }

    // 4. Hacemos el push a través del servicio y volvemos a la tabla
    this.serviceAlumno.addAlumno(this.alumno);
    this.router.navigate(['/gestionAlumnos']);
  }
  volverTabla() {
    this.router.navigate(['/gestionAlumnos']);
  }

  cargarAlumno(id: string) {
    this.alumno = this.serviceAlumno.getAlumno(id);
  }
  actualizarAlumno() {
    this.serviceAlumno.updateAlumno(this.alumno);
    this.router.navigate(['/gestionAlumnos']);
  }
}
