import { Injectable } from '@angular/core';
import { DetalleInscripcion, Inscripcion } from '../../models/inscripcion/inscripcion';
import { ClasesServices } from '../clasesServices/clases-services';

@Injectable({
  providedIn: 'root',
})
export class InscripcionService {

  inscripcion:Array<Inscripcion>;
  

  constructor(private clasesServices:ClasesServices){
    this.inscripcion = new Array< Inscripcion>();
    const clases = this.clasesServices.getClases();
    this.inscripcion = [
      {
        _id: "1",
        alumno: { _id: "1", nombre: "Probando123", apellido: "Pérez" },
        paquete: 16,
        detalle: [
          { clase: clases[5], profesor: clases[5].profesores[0], cantidadClases: 8 },  // Arquería (obligatorias)
          { clase: clases[1], profesor: clases[1].profesores[0], cantidadClases: 4 },  // Armas de Corte
          { clase: clases[4], profesor: clases[4].profesores[0], cantidadClases: 4 },  // Acrobacia
        ],
        inscripcionImporte:21000,
        formaPago: "Transferencia",
        importe: 81000,   // grupal, paquete de 16
        fechaPago: new Date(2026, 10, 2),
        fechaVencimiento: new Date(2026, 10, 30, 23, 59, 59),
        fichaMedica:true,
      },
      {
        _id: "2",
        alumno: { _id: "2", nombre: "probandoxd", apellido: "Gómez" },
        paquete: 12,
        detalle: [
          { clase: clases[2], profesor: clases[2].profesores[0], cantidadClases: 8 },  // Yoga Chino
          { clase: clases[3], profesor: clases[3].profesores[0], cantidadClases: 4 },  // Tai Chi
        ],
        inscripcionImporte:21000,
        formaPago: "QR",
        importe: 68000,   // grupal, paquete de 12
        fechaPago: new Date(2026, 10, 15),
        fechaVencimiento: new Date(2026, 10, 30, 23, 59, 59),
        fichaMedica:true,
      },
    ]
    this.getInscripciones();
  }

  getInscripciones(){
    return this.inscripcion;
  }

  getInscripcion(id : string){
    let inscripcion = this.inscripcion.find(inscripcion => inscripcion._id === id);
    return inscripcion;
  }

  addInscripcion(inscripcion:Inscripcion){
    const maxId = this.inscripcion.reduce(
     (max, i) => Math.max(max, Number(i._id) || 0),0
    );

    inscripcion._id= String(maxId + 1);
    this.inscripcion.push(inscripcion);
  }

  updateInscripcion(inscripcion:Inscripcion){
    this.inscripcion = this.inscripcion.map( i => i._id === inscripcion._id ? inscripcion : i);
  }

  deleteInscripcion(_id:string){
    this.inscripcion = this.inscripcion.filter(i => i._id !== _id);
  }




}
