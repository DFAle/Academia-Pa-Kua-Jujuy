import { Component } from '@angular/core';
import { AlumnoService } from '../../services/alumnoService/alumno-service';
import { Alumno } from '../../models/alumno/alumno';
import { CommonModule } from '@angular/common';
import { ProfesorService } from '../../services/profesorService/profesor-service';
import { Profesor } from '../../models/profesor/profesor';
import { Route, Router, RouterLink } from '@angular/router';

@Component({
  selector: 'app-tabla-alumnos',
  imports: [CommonModule],
  templateUrl: './tabla-alumnos.html',
  styleUrl: './tabla-alumnos.css',
})
export class TablaAlumnos {
  alumnos!: Array<Alumno>;
  profesores!: Array<Profesor>;
  constructor(private serviceAlumno: AlumnoService,private serviceProfesor: ProfesorService,private router: Router) {
    //this.iniciarVariable();
    this.listarAlumnos();
    console.log(this.activosRegulares());
    console.log(this.activosIrregulares());
    console.log(this.inactivos());
  }

  iniciarVariable() {
    this.alumnos = new Array<Alumno>();
  }
  listarAlumnos() {
    this.alumnos = this.serviceAlumno.alumnos;
    console.log(this.alumnos);
  }
  activosRegulares(): number {
    let activosRegulares = 0;
    for (const alumno of this.alumnos) {
      if (alumno.estaPago.nombre === 'Activo Regular') {
        activosRegulares++;
      }
    }
    return activosRegulares;
  }
  activosIrregulares(): number {
    let activosIrregulares = 0;
    for (const alumno of this.alumnos) {
      if (alumno.estaPago.nombre === 'Activo Irregular') {
        activosIrregulares++;
      }
    }
    return activosIrregulares;
  }
  inactivos(): number {
    let inactivos = 0;
    for (const alumno of this.alumnos) {
      if (alumno.estaPago.nombre === 'Inactivo') {
        inactivos++;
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
  }
  registrarAlumno() {
    this.router.navigate(['/gestionAlumnos/registerAlumno', '0']);
  }
  modificarAlumno(id: string){
    this.router.navigate(['/gestionAlumnos/registerAlumno', id]);
  }
  eliminarAlumno(id: string): void{
    const alumnoToDelete = this.serviceAlumno.getAlumno(id);
    if (alumnoToDelete) {
      this.serviceAlumno.deleteAlumno(alumnoToDelete);
      console.log(this.alumnos);
    } else {
      console.error(`Alumno con ID ${id} no encontrado.`);
    }
  }


}
