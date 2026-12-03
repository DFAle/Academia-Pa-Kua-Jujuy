import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Alumno } from '../../models/alumno/alumno';
import { AlumnoService } from '../../services/alumnoService/alumno-service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-register-alumno',
  imports: [FormsModule],
  templateUrl: './register-alumno.html',
  styleUrl: './register-alumno.css',
})
export class RegisterAlumno {
  accion!: string;
  alumno!: Alumno;
  tutor!: Alumno;
  constructor(private activatedRoute: ActivatedRoute,private router:Router,private serviceAlumno: AlumnoService) {
    this.alumno = new Alumno(); 
  }
 ngOnInit(): void {
    this.activatedRoute.params.subscribe((params) => {
      if (params['id'] == '0') {
        this.accion = 'new';
      } else {
        this.accion = 'update';
    //    this.cargarClase(params['id']);
      }
    });
  }

  agregarAlumno(): void {
    this.serviceAlumno.addAlumno(this.alumno);
    this.router.navigate(['/gestionAlumnos']);
  }
  volverTabla(){
    this.router.navigate(['/gestionAlumnos']);
  }
  


}
