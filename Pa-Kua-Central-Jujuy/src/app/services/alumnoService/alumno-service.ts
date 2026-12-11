import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Alumno } from '../../models/alumno/alumno';
import { EstadoPago } from '../../models/estadoPago/estado-pago';

@Injectable({
  providedIn: 'root',
})
export class AlumnoService {
  alumnos: Array<Alumno>;
  estadoPago: Array<any> = [{nombre: 'Activo Regular'},{nombre: 'Inactivo'},{nombre: 'Activo Irregular'}];

  constructor(private _http: HttpClient) {
  this.alumnos = [
    Object.assign(new Alumno(), {
      _id: '1', 
      nombre: 'Gonzalo', 
      apellido: 'Gaspar', 
      edad: 26, 
      sexo: 'Masculino',
      email: 'GonzaloG@gmial.com', 
      celular: '3885803412',
      pais: 'Argentina',
      provincia: 'Jujuy', 
      ciudad: 'San Salvador de Jujuy', 
      direccion: 'Calle Verdadera 1111',
      documento: '56464564', 
      fechaNacimiento: new Date(2000, 0, 1),
      estaPago: new EstadoPago('Inactivo')
    }),
    Object.assign(new Alumno(), {
      _id: '2', 
      nombre: 'Ale', 
      apellido: 'Cuellar', 
      edad: 25, 
      sexo: 'Masculino',
      email: 'AleC@gmial.com', 
      celular: '3888834234', 
      pais: 'Argentina',
      provincia: 'Jujuy', 
      ciudad: 'San Salvador de Jujuy', 
      direccion: 'Calle Verdadera 54534',
      documento: '12345678',
      fechaNacimiento: new Date(2001, 2, 2),
      estaPago: new EstadoPago('Inactivo')
    }),
    Object.assign(new Alumno(), {
      _id: '3', 
      nombre: 'Maria', 
      apellido: 'Garcia', 
      edad: 12, 
      sexo: 'Femenino',
      email: 'MariaG@gmial.com', 
      celular: '3888888889', 
      pais: 'Argentina',
      provincia: 'Jujuy', 
      ciudad: 'San Salvador de Jujuy', 
      direccion: 'Calle Falsa 123',
      documento: '12345679', 
      fechaNacimiento: new Date(2014, 9, 12),
      estaPago: new EstadoPago('Inactivo'),
      tutor: {
        parentesco: 'Padre', _id: '2132', nombre: 'Marcelo', apellido: 'Gomez',
        documento: '342342', edad: 22, sexo: 'M', email: 'mgomez@gmial.com', celular: '3423424'
      }
    }),
    Object.assign(new Alumno(), {
      _id: '4', 
      nombre: 'Facu', 
      apellido: 'Romero', 
      edad: 10, 
      sexo: 'Masculino',
      email: 'juanP@gmial.com', 
      celular: '3888888888', 
      pais: 'Argentina',
      provincia: 'Jujuy', 
      ciudad: 'San Salvador de Jujuy', 
      direccion: 'Calle Falsa 123',
      documento: '432423', 
      fechaNacimiento: new Date(2016, 5, 1),
      estaPago: new EstadoPago('Inactivo'),
      tutor: {
        parentesco: 'Madre', _id: '2133', nombre: 'Laura', apellido: 'Romero',
        documento: '342343', edad: 40, sexo: 'F', email: 'lromero@gmial.com', celular: '3423425'
      }
    })
  ];
  }
  addAlumno(alumno: Alumno) {
    this.alumnos.push(alumno);
  }
  getAlumnos(): Array<Alumno> {
    return this.alumnos;
  }
  getAlumno(id: string) {
    return this.alumnos.find((c) => c._id === id)!;
  }

  updateAlumno(alumno: Alumno) {
    const index = this.alumnos.findIndex((c) => c._id === alumno._id);
    if (index !== -1) {
      //this.alumnos[index] = alumno;
      Object.assign(this.alumnos[index], alumno);
    }
  }
  deleteAlumno(alumno: Alumno) {
     const index = this.alumnos.findIndex((c) => c._id === alumno._id);
    if (index !== -1) {
      this.alumnos.splice(index, 1);
    }
  }
}
