import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { ClasesServices } from '../../services/clasesServices/clases-services';
import { Clases, HorarioClase } from '../../models/clases/clases';
import { FormsModule, NgModel } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ProfesorService } from '../../services/MaestroService/maestro-service';
import { Profesor } from '../../models/maestro/maestro';
import { InscripcionService } from '../../services/inscripcionService/inscripcion-service';

@Component({
  selector: 'app-register-clases',
  imports: [FormsModule, CommonModule],
  templateUrl: './register-clases.html',
  styleUrl: './register-clases.css',
})
export class RegisterClases {
  accion!: string;
  clase!: Clases;
  opcionesCategoria: string[] = ['Niño', 'Jóvenes y Adultos'];
  opcionesTipo: string[] = ['Ordinaria', 'Extra Ordinaria'];
  diasSemana: string[] = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];
  opcionesPlanOrdinaria: string[] = ['Grupal', 'Particular'];
  opcionesExtraOrdinaria: string[] = ['Curso', 'Sesiones', 'Intensivo'];

  listaProfesores: Profesor[] = [];
  profesorSeleccionado: Profesor | null = null;

  nuevoHorario: HorarioClase = {
    dia: '',
    horaInicio: '',
    horaFin: '',
    cupoPorHorario: 15,
  };

  constructor(
    private activatedRoute: ActivatedRoute,
    private router: Router,
    private serviceClases: ClasesServices,
    private profeService: ProfesorService,
    private inscripcionService: InscripcionService
  ) {
    this.inicarVariable();
    this.clase = new Clases();
    this.listaProfesores = this.profeService.getProfesores();
    //  this.clase.estado = true;
  }
  ngOnInit(): void {
    this.activatedRoute.params.subscribe((params) => {
      if (params['id'] == '0') {
        this.accion = 'new';
      } else {
        this.accion = 'update';
        this.cargarClase(params['id']);
      }
    });
  }
  calcularCupoTotal(): number {
    const total = this.clase.cronograma.reduce(
      (acc, h) => acc + (Number(h.cupoPorHorario) || 0),
      0,
    );
    this.clase.cupoMaximo = total;
    return total;
  }

  agregarProfesor(): void {
    if (!this.profesorSeleccionado) return;

    // Evita agregar el mismo profesor dos veces
    const yaExiste = this.clase.profesores.some((p) => p._id === this.profesorSeleccionado?._id);
    if (!yaExiste) {
      this.clase.profesores.push(this.profesorSeleccionado);
    }
    this.profesorSeleccionado = null; // Limpia el select
  }

  eliminarProfesor(index: number): void {
    this.clase.profesores.splice(index, 1);
  }

  agregarHorario(): void {
    if (!this.nuevoHorario.dia || !this.nuevoHorario.horaInicio) {
      alert('Por favor selecciona al menos el día y la hora de inicio.');
      return;
    }

    if (!this.nuevoHorario.cupoPorHorario || this.nuevoHorario.cupoPorHorario <= 0) {
      alert('Por favor ingresa un cupo válido mayor a 0.');
      return;
    }

    this.clase.cronograma.push({
      ...this.nuevoHorario,
      cupoPorHorario: Number(this.nuevoHorario.cupoPorHorario),
      inscriptos: 0,
    });

    this.calcularCupoTotal();

    this.nuevoHorario = {
      dia: '',
      horaInicio: '',
      horaFin: '',
      cupoPorHorario: 15,
    };
  }
  eliminarHorario(index: number): void {
    this.clase.cronograma.splice(index, 1);
    this.calcularCupoTotal();
  }
  inicarVariable() {
    this.clase = new Clases();
  }

  registrarClase() {
    this.serviceClases.addClass(this.clase);
    this.inscripcionService.actualizarEstadosAlumnos();
    this.router.navigate(['gestionClases']);
  }
  cargarClase(id: string) {
    const original = this.serviceClases.getClase(id);
    this.clase = {
      ...original,
      profesores: [...(original.profesores || [])],
      cronograma: (original.cronograma || []).map((h) => ({ ...h })),
    };
    this.calcularCupoTotal();
  }

  actualizarClase() {
    this.clase.cronograma = this.clase.cronograma.map((h) => ({
      ...h,
      cupoPorHorario: Math.max(1, Number(h.cupoPorHorario) || 1),
    }));
    this.calcularCupoTotal();
    this.serviceClases.updateClase(this.clase);
    this.inscripcionService.actualizarEstadosAlumnos();
    this.router.navigate(['gestionClases']);
  }

  cancelar() {
    this.router.navigate(['gestionClases']);
  }
}
