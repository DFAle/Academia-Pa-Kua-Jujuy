import { Injectable } from '@angular/core';
import { DetalleInscripcion, Inscripcion } from '../../models/inscripcion/inscripcion';
import { ClasesServices } from '../clasesServices/clases-services';
import { AlumnoService } from '../alumnoService/alumno-service';
import { Alumno } from '../../models/alumno/alumno';
import { EstadoPago } from '../../models/estadoPago/estado-pago';
import { Clases } from '../../models/clases/clases';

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
      //ejemplos de inscripciones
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
    if (this.claseIncompatible(inscripcion)) return false;  
    if (this.claseSinCupo(inscripcion)) return false;
    if (inscripcion.alumno && this.alumnoYaInscripto(inscripcion.alumno._id)) return false;
    
    const maxId = this.inscripcion.reduce((max, i) => Math.max(max, Number(i._id) || 0), 0);
    inscripcion._id = String(maxId + 1);
    this.inscripcion.push(inscripcion);
    this.recalcularAlumnosEnClases();
    this.actualizarEstadosAlumnos();
    return true;
  }
 
  updateInscripcion(inscripcion: Inscripcion): boolean {
    if (this.claseIncompatible(inscripcion)) return false;
    if (this.claseSinCupo(inscripcion)) return false;
    this.inscripcion = this.inscripcion.map(i => i._id === inscripcion._id ? inscripcion : i);
    this.recalcularAlumnosEnClases();
    this.actualizarEstadosAlumnos();
    return true;
  }

  deleteInscripcion(_id:string){
    this.inscripcion = this.inscripcion.filter(i => i._id !== _id);
    this.recalcularAlumnosEnClases();
    this.actualizarEstadosAlumnos();
  }

  private ocupaCupo(ins: Inscripcion): boolean {
  if (!ins.fechaVencimiento) return false;
    const limite = this.finDelDia(ins.fechaVencimiento);
    limite.setDate(limite.getDate() + 7);   // fin de la semana de gracia
    return this.ahora() <= limite;
  }

  private recalcularAlumnosEnClases() {
    const clases = this.clasesServices.getClases();
    clases.forEach(c => c.alumnos = []);
    this.inscripcion.forEach(ins => {
      const alumno = ins.alumno;
      if (!alumno || !this.ocupaCupo(ins)) return;

      ins.detalle.forEach(d => {const clase = clases.find(c => c._id === d.clase?._id);
        if (clase && !clase.alumnos.some(a => a._id === alumno._id)) {
          clase.alumnos.push(alumno);
        }
      });
    });
  }

  alumnoYaInscripto(alumnoId: string): boolean {
    //const hoy = new Date(); //cambiar
    const hoy = this.ahora();   // <- antes: new Date() /////////////////////////////////////////////
    return this.inscripcion.some(i =>i.alumno?._id === alumnoId && new Date(i.fechaVencimiento) >= hoy);
  }

  // Convierte la fecha (Date o texto "2026-12-31") al final de ese día, 23:59:59
  private finDelDia(fecha: Date | string): Date {
    const d = typeof fecha === 'string' ? new Date(fecha + 'T00:00:00') : new Date(fecha);
    d.setHours(23, 59, 59, 999);
    return d;
  }

  private calcularEstado(alumnoId: string): string | null {
    const suyas = this.inscripcion.filter(i => i.alumno?._id === alumnoId && i.fechaVencimiento);
    if (suyas.length === 0) return null;   // sin inscripciones, no se toca
    // usamos el vencimiento más lejano
    const vence = suyas.map(i => this.finDelDia(i.fechaVencimiento)).reduce((a, b) => (a > b ? a : b));
    const limiteIrregular = new Date(vence);
    limiteIrregular.setDate(limiteIrregular.getDate() + 7);   // 7 días 

    //const hoy = new Date(); cambiar //////////////////////////////////////////
    const hoy = this.ahora(); ////////
    if (hoy <= vence) return 'Activo Regular';
    if (hoy <= limiteIrregular) return 'Activo Irregular';
    return 'Inactivo';
  }

  actualizarEstadosAlumnos() {
    this.alumnoService.getAlumnos().forEach(alumno => {
      const nuevo = this.calcularEstado(alumno._id);
      if (nuevo && alumno.estaPago?.nombre !== nuevo) {
        alumno.estaPago = new EstadoPago(nuevo);
      }
      
    });
    this.recalcularAlumnosEnClases();
  }

  /////
  fechaSimulada?: Date;   // SOLO PARA PRUEBAS
  private ahora(): Date {
    return this.fechaSimulada ? new Date(this.fechaSimulada) : new Date();
  }
  ////cupos
  cupoLleno(clase: Clases, alumnoId?: string): boolean {
    const ocupados = clase.alumnos.filter(a => a._id !== alumnoId).length;
    return ocupados >= clase.cupoMaximo;
  }
  claseSinCupo(inscripcion: Inscripcion): Clases | undefined {
    return inscripcion.detalle.map(d => d.clase).find(c => c && this.cupoLleno(c, inscripcion.alumno?._id));
  }
  // Un menor no puede ir a clases de Jóvenes y Adultos
  claseCompatible(clase: Clases, alumno?: Alumno): boolean {
    if (!alumno) return true;
    const esDeAdultos = clase.categoria?.toLowerCase().includes('adulto') ?? false;
    return alumno.esMenor ? !esDeAdultos : esDeAdultos;
  }

  claseIncompatible(inscripcion: Inscripcion): Clases | undefined {
    return inscripcion.detalle.map(d => d.clase).find(c => c && !this.claseCompatible(c, inscripcion.alumno));
  }
}
