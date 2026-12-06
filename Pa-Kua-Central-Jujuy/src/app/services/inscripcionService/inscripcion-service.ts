import { Injectable } from '@angular/core';
import { DetalleInscripcion, Inscripcion } from '../../models/inscripcion/inscripcion';
import { ClasesServices } from '../clasesServices/clases-services';
import { AlumnoService } from '../alumnoService/alumno-service';
import { Alumno } from '../../models/alumno/alumno';
import { EstadoPago } from '../../models/estadoPago/estado-pago';

@Injectable({
  providedIn: 'root',
})
export class InscripcionService {

  inscripcion:Array<Inscripcion>;
  

  constructor(private clasesServices:ClasesServices,private alumnoService:AlumnoService){
    this.inscripcion = new Array< Inscripcion>();
    const clases = this.clasesServices.getClases();
    const alumnos = this.alumnoService.getAlumnos();
    this.inscripcion = [
      {
      _id: "1",
      alumno: alumnos[0],
      paquete: 16,
      detalle: [
        { clase: clases[5], profesor: clases[5].profesores[0], cantidadClases: 8 },
        { clase: clases[1],profesor: clases[1].profesores[0], cantidadClases: 4 },
        { clase: clases[4],profesor: clases[4].profesores[0], cantidadClases: 4 },
      ],
      inscripcionImporte: 21000,
      formaPago: "Transferencia",
      importe: 81000,
      fechaPago: new Date(2026, 10, 2),
      fechaVencimiento: new Date(2026, 10, 30, 23, 59, 59),
      fichaMedica: true,
    },
    {
      _id: "2",
      alumno: alumnos[1],
      paquete: 12,
      detalle: [
        { clase: clases[2], profesor: clases[2].profesores[0], cantidadClases: 8 },
        { clase: clases[3], profesor: clases[3].profesores[0], cantidadClases: 4 },
      ],
      inscripcionImporte: 21000,
      formaPago: "QR",
      importe: 68000,
      fechaPago: new Date(2026, 10, 15),
      fechaVencimiento: new Date(2026, 10, 30, 23, 59, 59),
      fichaMedica: true,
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

  addInscripcion(inscripcion: Inscripcion) {
    const maxId = this.inscripcion.reduce(
      (max, i) => Math.max(max, Number(i._id) || 0), 0
    );
    inscripcion._id = String(maxId + 1);
    this.inscripcion.push(inscripcion);

    this.activarAlumno(inscripcion.alumno);
    this.recalcularAlumnosEnClases();

  }
  private activarAlumno(alumno?:Alumno){
    if(!alumno) return;
    alumno.estaPago = new EstadoPago('Activo Regular')
  }
  updateInscripcion(inscripcion:Inscripcion){
    this.inscripcion = this.inscripcion.map( i => i._id === inscripcion._id ? inscripcion : i);
    this.recalcularAlumnosEnClases();
  }

  deleteInscripcion(_id:string){
    this.inscripcion = this.inscripcion.filter(i => i._id !== _id);
    this.recalcularAlumnosEnClases();
  }


  private recalcularAlumnosEnClases() {
    const clases = this.clasesServices.getClases();

    clases.forEach(c => c.alumnos = []);

    this.inscripcion.forEach(ins => {
      const alumno = ins.alumno;
      if (!alumno) return;

      ins.detalle.forEach(d => {
        const clase = clases.find(c => c._id === d.clase?._id);
        if (clase && !clase.alumnos.some(a => a._id === alumno._id)) {
          clase.alumnos.push(alumno);
        }
      });
    });
  }
}
