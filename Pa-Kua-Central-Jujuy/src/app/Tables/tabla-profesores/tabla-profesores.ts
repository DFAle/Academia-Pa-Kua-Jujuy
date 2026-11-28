import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { ProfesorService } from '../../services/profesorService/profesor-service';
import { Profesor } from '../../models/profesor/profesor';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-tabla-profesores',
  imports: [CommonModule],
  templateUrl: './tabla-profesores.html',
  styleUrl: './tabla-profesores.css',
})
export class TablaProfesores {

  profesores:Array<Profesor>
  
  constructor(private profesorService : ProfesorService,private router:Router){   //inyecto el service para usarlo 
    this.profesores = new Array<Profesor>();
    this.listarProfesores();
     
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
  
}
