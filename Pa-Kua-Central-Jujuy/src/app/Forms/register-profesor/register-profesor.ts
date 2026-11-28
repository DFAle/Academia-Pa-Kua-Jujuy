import { Component } from '@angular/core';
import { ActivatedRoute, Route, Router } from '@angular/router';
import { ProfesorService } from '../../services/profesorService/profesor-service';
import { Profesor } from '../../models/profesor/profesor';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-register-profesor',
  imports: [FormsModule,CommonModule],
  templateUrl: './register-profesor.html',
  styleUrl: './register-profesor.css',
})
export class RegisterProfesor {
  accion:string="new";
  profesor:Profesor;

  constructor(private router: Router,private activatedRouter:ActivatedRoute,private serviceProfesor:ProfesorService) {
    this.profesor= new Profesor();
  }

  ngOnInit(){
    this.activatedRouter.params.subscribe(params => {
      if(params['id'] == "0"){
        this.accion = "new";
      }else{
        this.accion = "update";
        this.cargarProfesor(params['id']);
      }
    })
  }

  volver() {
    this.router.navigate(['/gestionprofesores']);
  }
  agregarProfesor(){
    this.serviceProfesor.addProfesor(this.profesor);
    this.router.navigate(["/gestionprofesores"])
  }
  cargarProfesor(id:string){
    this.profesor = this.serviceProfesor.getProfesor(id)!;
  }
  actualizarProfesor(){
    this.serviceProfesor.updateProfesor(this.profesor);
    this.router.navigate(["/gestionprofesores"])
  }
}
