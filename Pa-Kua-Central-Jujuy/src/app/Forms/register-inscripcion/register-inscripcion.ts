import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { InscripcionService } from '../../services/inscripcionService/inscripcion-service';
import { DetalleInscripcion, Inscripcion } from '../../models/inscripcion/inscripcion';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ClasesServices } from '../../services/clasesServices/clases-services';
import { Clases,HorarioClase } from '../../models/clases/clases';
import { Alumno } from '../../models/alumno/alumno';
import { AlumnoService } from '../../services/alumnoService/alumno-service';

@Component({
  selector: 'app-register-inscripcion',
  imports: [FormsModule,CommonModule],
  templateUrl: './register-inscripcion.html',
  styleUrl: './register-inscripcion.css',
})
export class RegisterInscripcion {

  accion:string='';
  inscripcion:Inscripcion;
  listaClases:Array<Clases>;
  listaAlumnos:Array<Alumno>;
  terminoBusquedaAlumno: string = '';
  mostrarLista: boolean = false;
  constructor(private activatedRouter:ActivatedRoute,private inscripcionService:InscripcionService,private clasesServices:ClasesServices, private router:Router,private alumnoService:AlumnoService){
    this.inscripcion= new Inscripcion();
    this.inscripcion.inscripcionImporte = 21000;
    this.listaClases = new Array<Clases>();
    this.listaAlumnos = new Array<Alumno>();
    this.obtenerClases();
    this.agregarClase();
    this.inscripcion.detalle[0].cantidadClases = 0;
    this.obtenerAlumnos();
  }

  obtenerAlumnos(){
    this.listaAlumnos = this.alumnoService.getAlumnos();
    this.listaAlumnos = this.listaAlumnos.filter(a => !this.inscripcionService.alumnoYaInscripto(a._id));
    console.log(this.listaAlumnos);
  }
  obtenerClases(){
    this.inscripcionService.actualizarEstadosAlumnos();  
    this.listaClases =this.clasesServices.getClases();
    console.log(this.listaClases);
  }
  cupoLleno(c: Clases): boolean {
    return this.inscripcionService.cupoLleno(c, this.inscripcion.alumno?._id);
  }
  agregarClase() {
    const detalle = new DetalleInscripcion();
    detalle.cantidadClases = this.BLOQUE;
    this.inscripcion.detalle.push(detalle);
  }

  quitarClase(index: number) {
    this.inscripcion.detalle.splice(index, 1);
  }

  onClaseChange(d: DetalleInscripcion, index: number) {
    d.horarios = [];
    const sigueValido = d.clase?.profesores.some(p => p._id === d.profesor?._id);
    if (!sigueValido) d.profesor = undefined;
    if (index === 0) {
      // cambió la clase principal: se reinicia todo lo que depende del plan
      this.inscripcion.detalle.splice(1);
      this.inscripcion.modalidad = undefined;
      this.inscripcion.paquete = undefined;
      d.cantidadClases = this.esOrdinaria ? 0 : 1;
    }
  }
  ngOnInit():void{
    this.activatedRouter.params.subscribe(params => {
      if(params['id'] == "0"){
        this.accion = "new";
      }else{
        this.accion = "update";
        this.cargarInscripcion(params['id']);
      }
    })
  }

  volver() {
    this.router.navigate(['/gestionInscripcion']);
  } 
  registrarInscripcion(){
    const hoy = new Date();
    this.inscripcion.fechaPago = hoy;
    this.inscripcion.fechaVencimiento = new Date(hoy.getFullYear(), hoy.getMonth() + 1, 0, 23, 59, 59, 999);

    const sinCupo = this.inscripcionService.claseSinCupo(this.inscripcion);
    if (sinCupo) {
      alert(`La clase ${sinCupo.disciplina} no tiene cupo disponible.`);
      return;
    }
    const sinHorario = this.inscripcionService.horarioSinCupo(this.inscripcion);
    if (sinHorario) {
      alert(`El horario ${sinHorario} no tiene cupo disponible.`);
      return;
    }
    if (!this.inscripcionService.addInscripcion(this.inscripcion)) {
      alert('No se pudo registrar: el alumno ya está inscripto.');
      return;
    }
    this.router.navigate(['/gestionInscripcion']);
  }

  cargarInscripcion(_id:string){
    this.inscripcion = this.inscripcionService.getInscripcion(_id)!;
    const todos = this.alumnoService.getAlumnos();
    this.listaAlumnos = todos.filter(a =>!this.inscripcionService.alumnoYaInscripto(a._id) || a._id === this.inscripcion.alumno?._id);
    console.log(this.inscripcion);
    if (this.inscripcion.alumno) {
      this.terminoBusquedaAlumno = `${this.inscripcion.alumno.nombre} ${this.inscripcion.alumno.apellido}`;
    }
  }

  actualizarInscripcion(){
    if (!this.inscripcionService.updateInscripcion(this.inscripcion)) {
      alert('No se pudo actualizar: alguna clase no tiene cupo.');
      return;
    }
    this.router.navigate(['/gestionInscripcion']);
  }

  compararPorId(a: any, b: any): boolean {
    return a && b ? a._id === b._id : a === b;
  }

  readonly PAQUETES: Record<string, number[]> = {
    Grupal: [8, 12, 16, 20, 24],
    Particular: [4, 8, 12, 16],
  };
  // Clases obligatorias 
  
  OBLIGATORIAS = 8;
  readonly BLOQUE = 4;
  get principal(): DetalleInscripcion | undefined {
    return this.inscripcion.detalle[0];
  }
  get plan(): string {
    return this.principal?.clase?.plan ?? '';
  }
  get esOrdinaria(): boolean {
    return this.principal?.clase?.tipo === 'Ordinaria';
  }
  get paquetesDisponibles(): number[] {
   return this.PAQUETES[this.plan] ?? [];
  }
  get obligatorias(): number {
    const p = this.inscripcion.paquete;
    if (!p) return 0;
    return Math.min(p, this.OBLIGATORIAS);
  }
  get asignadas(): number {
    return this.inscripcion.detalle.reduce((s, d) => s + (Number(d.cantidadClases) || 0), 0);
  }
  get restantes(): number {
    return (this.inscripcion.paquete ?? 0) - this.asignadas;
  }
  // Qué clases ofrece el select en cada fila
  clasesDisponibles(index: number): Clases[] {
    if (index === 0) return this.listaClases;
    const usadas = this.inscripcion.detalle.filter((_, i) => i !== index).map(d => d.clase?._id);
    return this.listaClases.filter(c => c.tipo === 'Ordinaria' && c.plan === this.plan && !usadas.includes(c._id));
  }

  onModalidadChange() {
    this.inscripcion.paquete = undefined;
    this.inscripcion.detalle.splice(1);
    if (this.principal) {
      this.principal.cantidadClases = this.inscripcion.modalidad === 'Unitario' ? 1 : 0;
    }
  }
  onPaqueteChange() {
    this.inscripcion.detalle.splice(1);
    if (this.principal) this.principal.cantidadClases = this.obligatorias;
  }
  get puedeAgregarClase(): boolean {
    return this.inscripcion.modalidad === 'Paquete' && !!this.inscripcion.paquete && this.restantes >= this.BLOQUE;
  }
  get puedeGuardar(): boolean {
    const i = this.inscripcion;
    if (!i.alumno || !this.principal?.clase) return false;
    //if (i.detalle.some(d => d.clase && this.cupoLleno(d.clase))) return false;
    if (i.detalle.some(d => d.clase && d.horarios.some(h => this.horarioLleno(h, d)))) return false;
    if (!i.detalle.every(d => d.clase && d.profesor && d.cantidadClases >= 1 && d.horarios.length >= 1)) return false;
    //if (!i.detalle.every(d => d.clase && d.profesor && d.cantidadClases >= 1)) return false;
    if (!this.esOrdinaria) return true;
    if (i.modalidad === 'Unitario') return i.detalle.length === 1 && this.principal.cantidadClases === 1;

    if (i.modalidad === 'Paquete') {
      if (!i.paquete || this.restantes !== 0) return false;
      if (this.principal.cantidadClases < this.obligatorias) return false; 
      return i.detalle.slice(1).every(d => d.cantidadClases % this.BLOQUE === 0);
    }
    return false;
  }
  // Opciones de cantidad para una fila extra: 4, 8, 12... sin pasarse de lo que falta
  opcionesCantidad(index: number): number[] {
    const actual = Number(this.inscripcion.detalle[index]?.cantidadClases) || 0;
    const maximo = this.restantes + actual;                        // lo que puede tomar esta fila
    const minimo = index === 0 ? this.obligatorias : this.BLOQUE;  // la principal arranca en 8
    const opciones: number[] = [];
    for (let n = minimo; n <= maximo; n += this.BLOQUE) opciones.push(n);
    return opciones;
  }
  onCantidadPrincipalChange() {
    this.inscripcion.detalle.splice(1);
  }
  get alumnosFiltrados(): Alumno[] {
    const texto = this.terminoBusquedaAlumno.trim().toLowerCase();
    if (texto === '') return this.listaAlumnos;

    return this.listaAlumnos.filter(a => {
      const nombre = (a.nombre || '').toLowerCase();
      const apellido = (a.apellido || '').toLowerCase();
      const nombreCompleto = `${nombre} ${apellido}`;      // "gonzalo gaspar"
      const apellidoNombre = `${apellido} ${nombre}`;      // "gaspar gonzalo"
      const dni = String(a.documento || '').toLowerCase();
      return nombre.includes(texto)
        || apellido.includes(texto)
        || nombreCompleto.includes(texto)
        || apellidoNombre.includes(texto)
        || dni.includes(texto)
    });
  }
  onBuscarAlumno() {
    this.mostrarLista = true;
    // si ya había uno elegido y vuelve a escribir, se des-selecciona
    if (this.inscripcion.alumno) {
      this.inscripcion.alumno = undefined;
    }
  }
  seleccionarAlumno(a: Alumno) {
    this.inscripcion.alumno = a;
    this.terminoBusquedaAlumno = `${a.nombre} ${a.apellido}`;
    this.mostrarLista = false;
  }

  horarioElegido(d: DetalleInscripcion, h: HorarioClase): boolean {
    const key = this.inscripcionService.horarioKey(h);
    return d.horarios.some(x => this.inscripcionService.horarioKey(x) === key);
  }

  toggleHorario(d: DetalleInscripcion, h: HorarioClase) {
    const key = this.inscripcionService.horarioKey(h);
    if (this.horarioElegido(d, h)) {
      d.horarios = d.horarios.filter(x => this.inscripcionService.horarioKey(x) !== key);
    } else {
      d.horarios.push(h);
    }
  }

  horarioLleno(h: HorarioClase, d: DetalleInscripcion): boolean {
    return d.clase? this.inscripcionService.horarioLleno(d.clase, h, this.inscripcion._id): false;
  }
  plazasTomadas(c: Clases): number {
    return this.inscripcionService.plazasTomadas(c);
  }

  plazasTotales(c: Clases): number {
    return this.inscripcionService.plazasTotales(c);
  }
}
