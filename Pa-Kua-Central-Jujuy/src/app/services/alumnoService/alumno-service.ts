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
      {
        _id: '1',
        nombre: 'Juan',
        apellido: 'Perez',
        edad: 24,
        sexo: 'Masculino',
        email: 'juanP@gmial.com',
        celular: '3888888888',
        pais: 'Argentina',
        provincia: 'Jujuy',
        ciudad: 'San Salvador de Jujuy',
        direccion: 'Calle Falsa 123',
        documento: '432423',
        fechaNacimiento: new Date('2004-6-1'),
        esMenor: false,
        estaPago: new EstadoPago('Activo Regular')
      },
      {
        _id: '2',
        nombre: 'Gonzalo',
        apellido: 'Gaspar',
        edad: 15,
        sexo: 'Masculino',
        email: 'GonzaloG@gmial.com',
        celular: '3885803412',
        pais: 'Argentina',
        provincia: 'Jujuy',
        ciudad: 'San Salvador de Jujuy',
        direccion: 'Calle Verdadera 1111',
        documento: '56464564',
        fechaNacimiento: new Date('2000-1-1'),
        esMenor: false,
        estaPago: new EstadoPago('Activo Irregular')
      },
      {
        _id: '3',
        nombre: 'Ale',
        apellido: 'Cuellar',
        edad: 20,
        sexo: 'Masculino',
        email: 'AleC@gmial.com',
        celular: '3888834234',
        pais: 'Argentina',
        provincia: 'Jujuy',
        ciudad: 'San Salvador de Jujuy',
        direccion: 'Calle Verdadera 54534',
        documento: '12345678',
        fechaNacimiento: new Date('2001-3-2'),
        esMenor: false,
        estaPago: new EstadoPago('Activo Irregular')
      },
      {
        _id: '4',
        nombre: 'Maria',
        apellido: 'Garcia',
        edad: 15,
        sexo: 'Femenino',
        email: 'MariaG@gmial.com',
        celular: '3888888889',
        pais: 'Argentina',
        provincia: 'Jujuy',
        ciudad: 'San Salvador de Jujuy',
        direccion: 'Calle Falsa 123',
        documento: '12345678',
        fechaNacimiento: new Date('2004-5-1'),
        esMenor: false,
        estaPago: new EstadoPago('Inactivo')
      },
      {
        _id: '5',
        nombre: 'Facu',
        apellido: 'Romero',
        edad: 14,
        sexo: 'Masculino',
        email: 'juanP@gmial.com',
        celular: '3888888888',
        pais: 'Argentina',
        provincia: 'Jujuy',
        ciudad: 'San Salvador de Jujuy',
        direccion: 'Calle Falsa 123',
        documento: '432423',
        fechaNacimiento: new Date('2004-6-1'),
        esMenor: false,
        estaPago: new EstadoPago('Activo Regular')
      },{
        _id: '6',
        nombre: 'Pablo',
        apellido: 'Morales',
        edad: 44,
        sexo: 'Masculino',
        email: 'juanP@gmial.com',
        celular: '3888888888',
        pais: 'Argentina',
        provincia: 'Jujuy',
        ciudad: 'San Salvador de Jujuy',
        direccion: 'Calle Falsa 123',
        documento: '432423',
        fechaNacimiento: new Date('2004-6-1'),
        esMenor: false,
        estaPago: new EstadoPago('Activo Regular')
      },{
        _id: '7',
        nombre: 'Matias',
        apellido: 'Maraz',
        edad: 22,
        sexo: 'Masculino',
        email: 'juanP@gmial.com',
        celular: '3888888888',
        pais: 'Argentina',
        provincia: 'Jujuy',
        ciudad: 'San Salvador de Jujuy',
        direccion: 'Calle Falsa 123',
        documento: '432423',
        fechaNacimiento: new Date('2002-6-1'),
        esMenor: false,
        estaPago: new EstadoPago('Inactivo')
      },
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
      this.alumnos[index] = alumno;
    }
  }
  deleteAlumno(alumno: Alumno) {
     const index = this.alumnos.findIndex((c) => c._id === alumno._id);
    if (index !== -1) {
      this.alumnos.splice(index, 1);
    }
  }
}
