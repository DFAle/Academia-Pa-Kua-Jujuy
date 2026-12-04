import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { InscripcionService } from '../../services/inscripcionService/inscripcion-service';
import { DetalleInscripcion, Inscripcion } from '../../models/inscripcion/inscripcion';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { ClasesServices } from '../../services/clasesServices/clases-services';
import { Clases } from '../../models/clases/clases';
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
  constructor(private activatedRouter:ActivatedRoute,private inscripcionService:InscripcionService,private clasesServices:ClasesServices, private router:Router,private alumnoService:AlumnoService){
    this.inscripcion= new Inscripcion();
    this.listaClases = new Array<Clases>();
    this.listaAlumnos = new Array<Alumno>();
    this.obtenerClases();
    this.agregarClase();
    this.obtenerAlumnos();
  }

  obtenerAlumnos(){
    this.listaAlumnos = this.alumnoService.getAlumnos();
    console.log(this.listaAlumnos);
  }
  obtenerClases(){
    this.listaClases =this.clasesServices.getClases();
    console.log(this.listaClases);
  }
  agregarClase() {
    const detalle = new DetalleInscripcion();
    detalle.cantidadClases = 0;
    this.inscripcion.detalle.push(detalle);
  }

  quitarClase(index: number) {
    this.inscripcion.detalle.splice(index, 1);
  }

 onClaseChange(d: DetalleInscripcion) {
  const sigueValido = d.clase?.profesores.some(p => p._id === d.profesor?._id);
  if (!sigueValido) {
    d.profesor = undefined;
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
    this.inscripcionService.addInscripcion(this.inscripcion);
    this.router.navigate(['/gestionInscripcion']);
  }
  cargarInscripcion(_id:string){
    this.inscripcion = this.inscripcionService.getInscripcion(_id)!;
    console.log(this.inscripcion);
  }
  actualizarInscripcion(){
    this.inscripcionService.updateInscripcion(this.inscripcion);
    this.router.navigate(['/gestionInscripcion']);
  }
 
}
