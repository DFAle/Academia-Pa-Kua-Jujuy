import { Component } from '@angular/core';
import { AlumnoService } from '../../services/alumnoService/alumno-service';
import { Alumno } from '../../models/alumno/alumno';
import { CommonModule } from '@angular/common';
import { ProfesorService } from '../../services/profesorService/profesor-service';
import { Profesor } from '../../models/profesor/profesor';
import { Route, Router, RouterLink } from '@angular/router';
import { ClasesServices } from '../../services/clasesServices/clases-services';

@Component({
  selector: 'app-tabla-alumnos',
  imports: [CommonModule],
  templateUrl: './tabla-alumnos.html',
  styleUrl: './tabla-alumnos.css',
})
export class TablaAlumnos {
  alumnos!: Array<Alumno>;
  profesores!: Array<Profesor>;
  constructor(private serviceAlumno: AlumnoService,private serviceProfesor: ProfesorService,private router: Router,private serviceClases: ClasesServices,) {
    //this.iniciarVariable();
    this.listarAlumnos();
    console.log(this.alumnosActivosRegulares());
    console.log(this.alumnosActivosIrregulares());
    console.log(this.alumnosInactivos());
    this.listarProfesores();
    console.log("Listado de Alumno: ", this.alumnos);
  }

  iniciarVariable() {
    this.alumnos = new Array<Alumno>();
  }
  listarAlumnos() {
    this.alumnos = this.serviceAlumno.alumnos;
    console.log(this.alumnos);
  }
  alumnosActivosRegulares(): number {
    let activosRegulares = 0;
    for (const alumno of this.serviceClases.getClases()) {
      for (let i = 0; i < alumno.alumnos.length; i++) {
        if (alumno.alumnos[i].estaPago.nombre === 'Activo Regular') {
          activosRegulares++;
        }
      }
    }
    return activosRegulares;
  }
  alumnosActivosIrregulares(): number {
    let activosIrregulares = 0;
    for (const alumno of this.serviceClases.getClases()) {
      for (let i = 0; i < alumno.alumnos.length; i++) {
        if (alumno.alumnos[i].estaPago.nombre === 'Activo Irregular') {
          activosIrregulares++;
        }
      }
    }
    return activosIrregulares;
  }
  alumnosInactivos(): number {
    let inactivos = 0;
    for (const alumno of this.serviceClases.getClases()) {
      for (let i = 0; i < alumno.alumnos.length; i++) {
        if (alumno.alumnos[i].estaPago.nombre === 'Inactivo') {
          inactivos++;
        }
      }
    }
    return inactivos;
  }

  profesTotales(): number {
    let profesTotales = 0;
    this.profesores = this.serviceProfesor.getProfesores();
    profesTotales = this.profesores.length;
    return profesTotales;
  }
  listarProfesores() {
    this.profesores = this.serviceProfesor.getProfesores();
    console.log(this.profesores);
  }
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
      console.log(this.alumnos);
    } else {
      console.error(`Alumno con ID ${id} no encontrado.`);
    }
  }
  alumnosTotalesPorProfes(profe: Profesor): number {
    let total = 0;
    for(const clase of this.serviceClases.getClases()){
      for(let i = 0; i < clase.profesores.length; i++){
          if(clase.profesores[i].nombre === profe.nombre){
            total= total+clase.alumnos.length;
          }
      }
    }
    return total;
  }
}
