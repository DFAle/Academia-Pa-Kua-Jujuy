import { Injectable } from '@angular/core';
import { DetalleInscripcion, Inscripcion } from '../../models/inscripcion/inscripcion';
import { ClasesServices } from '../clasesServices/clases-services';
import { AlumnoService } from '../alumnoService/alumno-service';
import { EstadoPago } from '../../models/estadoPago/estado-pago';
import { Clases,HorarioClase} from '../../models/clases/clases';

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
    if (this.claseSinCupo(inscripcion)) return false;
    if (this.horarioSinCupo(inscripcion)) return false;
    if (inscripcion.alumno && this.alumnoYaInscripto(inscripcion.alumno._id)) return false;
    
    const maxId = this.inscripcion.reduce((max, i) => Math.max(max, Number(i._id) || 0), 0);
    inscripcion._id = String(maxId + 1);
    this.inscripcion.push(inscripcion);
    this.recalcularAlumnosEnClases();
    this.actualizarEstadosAlumnos();
    return true;
  }
 
  updateInscripcion(inscripcion: Inscripcion): boolean {
    if (this.claseSinCupo(inscripcion)) return false;
    if (this.horarioSinCupo(inscripcion)) return false;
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
    clases.forEach(c => {
      c.alumnos = [];
      c.cronograma.forEach(h => h.inscriptos = 0);
    });

    this.inscripcion.forEach(ins => {
      const alumno = ins.alumno;
      if (!alumno || !this.ocupaCupo(ins)) return;

      ins.detalle.forEach(d => {const clase = clases.find(c => c._id === d.clase?._id);
        if (!clase) return;

        (d.horarios ?? []).forEach(elegido => {
          const h = clase.cronograma.find(x => this.horarioKey(x) === this.horarioKey(elegido));
          if (!h) return;                                   // ese horario ya no existe

          h.inscriptos = (h.inscriptos || 0) + 1;

          // el alumno entra a la clase solo si tiene al menos un horario vigente
          if (!clase.alumnos.some(a => a._id === alumno._id)) {
            clase.alumnos.push(alumno);
          }
        });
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
    this.sincronizarConClases()
    this.alumnoService.getAlumnos().forEach(alumno => {
      const nuevo = this.calcularEstado(alumno._id);
      if (nuevo && alumno.estaPago?.nombre !== nuevo) {
        alumno.estaPago = new EstadoPago(nuevo);
      }
      
    });
    this.recalcularAlumnosEnClases();
  }
  // Alinea las inscripciones con el estado actual de las clases:
  // - d.clase pasa a apuntar a la clase vigente (no a una copia vieja)
  // - se quitan los horarios que ya no existen en el cronograma
  // - se quitan los detalles cuya clase fue eliminada
  private sincronizarConClases() {
    const clases = this.clasesServices.getClases();

    this.inscripcion.forEach(ins => {
      ins.detalle = ins.detalle.filter(d => {
        
        if (!d.clase) return true;
        const vigente = clases.find(c => c._id === d.clase!._id);
        if (!vigente) return false;          // la clase se eliminó: se quita el detalle
        d.clase = vigente;                   // referencia a la clase actual
        if (d.profesor && !vigente.profesores.some(p => p._id === d.profesor!._id)) {d.profesor = undefined;}   // el usuario tendrá que elegir otro al editar
        // se conservan solo los horarios que siguen existiendo, con el objeto actual
        d.horarios = (d.horarios ?? []).map(elegido => vigente.cronograma.find(h => this.horarioKey(h) === this.horarioKey(elegido))).filter((h): h is HorarioClase => !!h);
        return true;
      });
    });
  }
  /////
  fechaSimulada?: Date;   // SOLO PARA PRUEBAS
  private ahora(): Date {
    return this.fechaSimulada ? new Date(this.fechaSimulada) : new Date();
  }

  // Clase llena = todos sus horarios (con cupo definido) están llenos
  cupoLleno(clase: Clases, excluirId?: string): boolean {
    const conCupo = (clase.cronograma ?? []).filter(h => h.cupoPorHorario);
    if (conCupo.length === 0) return false;   // sin cupos definidos: sin límite
    return conCupo.every(h => this.horarioLleno(clase, h, excluirId));
  }
  claseSinCupo(inscripcion: Inscripcion): Clases | undefined {
    return inscripcion.detalle.map(d => d.clase).find(c => c && this.cupoLleno(c, inscripcion._id));
  }
  // Un horario no tiene _id: se identifica por día + hora
  horarioKey(h: HorarioClase): string {
    return `${h.dia}|${h.horaInicio}|${h.horaFin ?? ''}`;
  }
  plazasTomadas(clase: Clases, excluirId?: string): number {
    return (clase.cronograma ?? []).reduce((total, h) => total + this.ocupantesHorario(clase, h, excluirId), 0);
  }
  // Plazas totales = suma de cupoPorHorario
  plazasTotales(clase: Clases): number {
    return (clase.cronograma ?? []).reduce((total, h) => total + (Number(h.cupoPorHorario) || 0), 0);
  }
  // Cuántas inscripciones vigentes ocupan ese horario (se puede excluir una, para editar)
  ocupantesHorario(clase: Clases, h: HorarioClase, excluirId?: string): number {
    const key = this.horarioKey(h);
    return this.inscripcion.filter(ins =>
      ins._id !== excluirId &&
      this.ocupaCupo(ins) &&
      ins.detalle.some(d =>
        d.clase?._id === clase._id &&
        (d.horarios ?? []).some(x => this.horarioKey(x) === key)
      )
    ).length;
  }

  horarioLleno(clase: Clases, h: HorarioClase, excluirId?: string): boolean {
    if (!h.cupoPorHorario) return false;   // sin cupo definido: sin límite
    return this.ocupantesHorario(clase, h, excluirId) >= h.cupoPorHorario;
  }

  // Devuelve un texto con el primer horario sin cupo (o undefined si todo está bien)
  horarioSinCupo(inscripcion: Inscripcion): string | undefined {
    for (const d of inscripcion.detalle) {
      if (!d.clase) continue;
      for (const h of d.horarios ?? []) {
        if (this.horarioLleno(d.clase, h, inscripcion._id)) {
          return `${d.clase.disciplina} ${h.dia} ${h.horaInicio}`;
        }
      }
    }
    return undefined;
  }
}
