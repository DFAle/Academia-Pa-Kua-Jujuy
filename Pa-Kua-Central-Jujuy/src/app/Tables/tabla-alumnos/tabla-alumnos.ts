import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms'; // <-- Necesario para [(ngModel)]
import { Router } from '@angular/router';
import { AlumnoService } from '../../services/alumnoService/alumno-service';
import { ProfesorService } from '../../services/MaestroService/maestro-service';
import { ClasesServices } from '../../services/clasesServices/clases-services';
import { Alumno } from '../../models/alumno/alumno';
import { InscripcionService } from '../../services/inscripcionService/inscripcion-service';
import { Profesor } from '../../models/maestro/maestro';

@Component({
  selector: 'app-tabla-alumnos',
  imports: [CommonModule, FormsModule], // <-- Agregamos FormsModule
  templateUrl: './tabla-alumnos.html',
  styleUrl: './tabla-alumnos.css',
})
export class TablaAlumnos implements OnInit {
  // Listados
  todosLosAlumnos: Array<Alumno> = []; // Respaldo completo sin filtrar
  alumnosPorProfesor: Array<Alumno> = []; // Alumnos del profesor seleccionado (base para contadores)
  alumnos: Array<Alumno> = []; // Alumnos finales que se renderizan en la tabla

  profesores: Array<Profesor> = [];

  // Estados de los filtros
  profesorSeleccionadoId: string = ''; // '' significa "Todos los profesores"
  estadoSeleccionado: string = 'TODOS'; // 'TODOS' | 'Activo Regular' | 'Activo Irregular' | 'Inactivo'
  terminoBusqueda: string = '';
  alumnoSeleccionadoTutor: Alumno | null = null;
  constructor(private serviceAlumno: AlumnoService,private serviceProfesor: ProfesorService,private router: Router,private serviceClases: ClasesServices,private inscripcionService:InscripcionService) {
    
    
  }

  ngOnInit(): void {
    this.inscripcionService.actualizarEstadosAlumnos();
    this.listarAlumnos();
    this.listarProfesores();
  }

  listarAlumnos() {
    this.todosLosAlumnos = this.serviceAlumno.alumnos || [];
    this.aplicarFiltros();
    console.log(this.todosLosAlumnos)
  }

  listarProfesores() {
    this.profesores = this.serviceProfesor.getProfesores() || [];
  }

  // ===== LÓGICA DE FILTRADO =====

  aplicarFiltros() {
    // 1. Filtramos por profesor (define la base para los contadores)
    if (!this.profesorSeleccionadoId) {
      this.alumnosPorProfesor = [...this.todosLosAlumnos];
    } else {
      const idsAlumnosDelProfe = new Set<string>();

      for (const clase of this.serviceClases.getClases()) {
        const dictaLaClase = clase.profesores.some(
          (p: any) =>
            p._id === this.profesorSeleccionadoId || p.nombre === this.profesorSeleccionadoId,
        );

        if (dictaLaClase) {
          for (const al of clase.alumnos) {
            idsAlumnosDelProfe.add(al._id);
          }
        }
      }

      this.alumnosPorProfesor = this.todosLosAlumnos.filter((a) => idsAlumnosDelProfe.has(a._id));
    }

    // 2. Filtramos por estado (Todos, Activos, Irregulares, Inactivos)
    let resultado = [...this.alumnosPorProfesor];

    if (this.estadoSeleccionado !== 'TODOS') {
      resultado = resultado.filter((a) => a.estaPago?.nombre === this.estadoSeleccionado);
    }

    // 3. Filtramos por búsqueda inteligente (Nombre, Apellido o DNI)
    const texto = this.terminoBusqueda.trim().toLowerCase();

    if (texto !== '') {
      resultado = resultado.filter((a: any) => {
        const nombre = (a.nombre || '').toLowerCase();
        const apellido = (a.apellido || '').toLowerCase();
        const nombreCompleto = `${nombre} ${apellido}`; // Por si escriben "Gonzalo Perez"
        const dni = String(a.documento || '').toLowerCase();

        return (
          nombre.includes(texto) ||
          apellido.includes(texto) ||
          nombreCompleto.includes(texto) ||
          dni.includes(texto)
        );
      });
    }

    // Asignamos el resultado final a la tabla
    this.alumnos = resultado;
  }

  // Actualizamos Mostrar Todos para que también vacíe el buscador
  mostrarTodos() {
    this.profesorSeleccionadoId = '';
    this.estadoSeleccionado = 'TODOS';
    this.terminoBusqueda = ''; // <-- Limpia la caja de texto
    this.aplicarFiltros();
  }

  // Se ejecuta al cambiar el <select> de profesores
  onCambioProfesor() {
    this.aplicarFiltros();
  }

  // Se ejecuta al hacer clic en los chips de estado
  filtrarPorEstado(estado: string) {
    this.estadoSeleccionado = estado;
    this.aplicarFiltros();
  }

  // ===== CONTADORES DINÁMICOS (se calculan sobre alumnosPorProfesor) =====

  totalAlumnosFiltrados(): number {
    return this.alumnosPorProfesor.length;
  }

  alumnosActivosRegulares(): number {
    return this.alumnosPorProfesor.filter((a) => a.estaPago?.nombre === 'Activo Regular').length;
  }

  alumnosActivosIrregulares(): number {
    return this.alumnosPorProfesor.filter((a) => a.estaPago?.nombre === 'Activo Irregular').length;
  }

  alumnosInactivos(): number {
    return this.alumnosPorProfesor.filter((a) => a.estaPago?.nombre === 'Inactivo').length;
  }

  profesTotales(): number {
    return this.profesores.length;
  }

  // Cuenta alumnos únicos a cargo de un profesor (evita duplicados si un alumno va a 2 clases del mismo profe)
  alumnosTotalesPorProfes(profe: Profesor): number {
    const idsUnicos = new Set<string>();
    for (const clase of this.serviceClases.getClases()) {
      const estaElProfe = clase.profesores.some(
        (p: any) => p._id === (profe as any)._id || p.nombre === profe.nombre,
      );
      if (estaElProfe) {
        for (const al of clase.alumnos) {
          idsUnicos.add(al._id);
        }
      }
    }
    return idsUnicos.size;
  }

  // ===== ACCIONES CRUD =====

  registrarAlumno() {
    this.router.navigate(['/gestionAlumnos/registerAlumno', '0']);
  }

  modificarAlumno(id: string) {
    this.router.navigate(['/gestionAlumnos/registerAlumno', id]);
  }

  eliminarAlumno(id: string): void {
    const alumnoToDelete = this.serviceAlumno.getAlumno(id);
    if (alumnoToDelete) {
      this.serviceAlumno.deleteAlumno(alumnoToDelete);
      this.listarAlumnos(); // Refresca los listados y contadores tras eliminar
    } else {
      console.error(`Alumno con ID ${id} no encontrado.`);
    }
  }

  cambiarFechaPrueba(valor: string) {
    this.inscripcionService.fechaSimulada = valor ? new Date(valor + 'T12:00:00') : undefined;
    this.inscripcionService.actualizarEstadosAlumnos();
    this.listarAlumnos();
  }
  verTutor(alumno: Alumno) {
  this.alumnoSeleccionadoTutor = alumno;
}

cerrarModalTutor() {
  this.alumnoSeleccionadoTutor = null;
}
}
