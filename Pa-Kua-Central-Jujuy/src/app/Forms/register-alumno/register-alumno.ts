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
  dniRepetido: boolean = false;
  fechaTexto: string = '';   // lo que muestra el input de fecha ("2012-06-01")
  conTutor: boolean = false;   // lo controla el usuario con el interruptor
  constructor(private activatedRoute: ActivatedRoute,private router: Router,private serviceAlumno: AlumnoService,) {
    this.alumno = new Alumno();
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
  verificarDni(): void {
    const listaAlumnos = this.serviceAlumno.getAlumnos();
    // Buscamos si algún alumno tiene el mismo documento (ignorando al mismo alumno si estamos editando)
    const encontrado = listaAlumnos.find((a) => a.documento === this.alumno.documento && a._id !== this.alumno._id);

    // Si lo encontró, dniRepetido pasa a true. Si no, false.
    this.dniRepetido = encontrado != undefined;
  }

  agregarAlumno(): void {
    // Doble seguridad: si está repetido, frenamos la función acá
    if (this.dniRepetido) return;

    // 1. ID nuevo: el más alto que existe + 1 (no se repite aunque borres alumnos)
    const maxId = this.serviceAlumno.getAlumnos().reduce((m, a) => Math.max(m, Number(a._id) || 0), 0);
    this.alumno._id = String(maxId + 1);

    // 2. Fecha como Date y edad calculada
    this.alumno.fechaNacimiento = new Date(this.fechaTexto + 'T00:00:00');
    this.alumno.edad = this.alumno.edadActual;

    // 3. Estado por defecto hasta que esté conectada la parte de pagos
    if (!this.alumno.estaPago) {
      this.alumno.estaPago = new EstadoPago('Inactivo');
    }

    // 4. Se guarda el tutor solo si activaron el interruptor
    this.alumno.tutor = this.conTutor ? Object.assign(new Tutor(), this.tutor) : undefined;

    // 5. Guardamos y volvemos a la tabla
    this.serviceAlumno.addAlumno(this.alumno);
    this.router.navigate(['/gestionAlumnos']);
  }
  volverTabla() {
    this.router.navigate(['/gestionAlumnos']);
    
  }

  cargarAlumno(id: string) {
    const alumnoOriginal = this.serviceAlumno.getAlumno(id);
    this.alumno = Object.assign(new Alumno(), alumnoOriginal);   // copia, pero con getters
    this.fechaTexto = this.formatearFecha(this.alumno.fechaNacimiento);
    if (alumnoOriginal.tutor) {
      this.tutor = Object.assign(new Tutor(), alumnoOriginal.tutor);
    } else {
      this.tutor = new Tutor();
    }
    this.conTutor = !!alumnoOriginal.tutor;   // al editar, el interruptor refleja si ya tenía tutor
  }
  actualizarAlumno() {
    // Vinculamos o limpiamos el tutor igual que al crear
    this.alumno.tutor = this.conTutor ? Object.assign(new Tutor(), this.tutor) : undefined;    this.alumno.edad = this.alumno.edadActual;
    this.alumno.fechaNacimiento = new Date(this.fechaTexto + 'T00:00:00');
    this.serviceAlumno.updateAlumno(this.alumno);
    this.router.navigate(['/gestionAlumnos']);
  }
  private formatearFecha(f?: Date | string): string {
    if (!f) return '';
    if (typeof f === 'string') return f.substring(0, 10);
    const d = new Date(f);
    const mes = String(d.getMonth() + 1).padStart(2, '0');
    const dia = String(d.getDate()).padStart(2, '0');
    return `${d.getFullYear()}-${mes}-${dia}`;
  }
}
