import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { ProfesorService } from '../../services/MaestroService/maestro-service';
import { Profesor } from '../../models/maestro/maestro';
import { CommonModule } from '@angular/common';
import { ClasesServices } from '../../services/clasesServices/clases-services';
import { Clases } from '../../models/clases/clases';

@Component({
  selector: 'app-tabla-profesores',
  imports: [CommonModule],
  templateUrl: './tabla-maestro.html',
  styleUrl: './tabla-maestro.css',
})
export class TablaProfesores {

  profesores:Array<Profesor>
  clases: Array<Clases>  
  constructor(private profesorService : ProfesorService,private router:Router, private serviceClases: ClasesServices){   //inyecto el service para usarlo 
    this.clases = new Array<Clases>;
    this.profesores = new Array<Profesor>();
    this.listarProfesores();
    this.listarClases();
     
  }
  listarProfesores(){
    //llamo al service
    this.profesores = this.profesorService.getProfesores();
  }
  nuevoProfesor(){
    console.log("ir al formulario del profesor");
    this.router.navigate(["gestionprofesores/registerProfesor","0"]); 

  }
  modificarProfesor(id:string){
    console.log("ir al formulario del profesor");
    this.router.navigate(["/gestionprofesores/registerProfesor",id]); 
  }
  eliminarProfesor(_id:string){
    this.profesorService.deleteProfesor(_id);
    this.listarProfesores();
  }
  listarClases(){
    this.clases = this.serviceClases.getClases();
  }
}
