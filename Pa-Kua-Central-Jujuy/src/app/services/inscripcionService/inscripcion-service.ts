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

  addInscripcion(inscripcion: Inscripcion) :boolean{
    if (inscripcion.alumno && this.alumnoYaInscripto(inscripcion.alumno._id)) {
      return false;   // ya inscripto, no se guarda
    }
    const maxId = this.inscripcion.reduce(
      (max, i) => Math.max(max, Number(i._id) || 0), 0
    );
    inscripcion._id = String(maxId + 1);
    this.inscripcion.push(inscripcion);

    this.activarAlumno(inscripcion.alumno);
    this.recalcularAlumnosEnClases();

    return true;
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

  alumnoYaInscripto(alumnoId: string): boolean {
    const hoy = new Date();
    return this.inscripcion.some(i =>i.alumno?._id === alumnoId && new Date(i.fechaVencimiento) >= hoy);
  }
}
