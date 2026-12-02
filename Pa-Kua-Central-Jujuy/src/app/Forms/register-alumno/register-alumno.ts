import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-register-alumno',
  imports: [],
  templateUrl: './register-alumno.html',
  styleUrl: './register-alumno.css',
})
export class RegisterAlumno {
  accion!: string;
  constructor(private activatedRoute: ActivatedRoute,private router:Router) {
    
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


  volverTabla(){
    this.router.navigate(['/gestionAlumnos']);
  }
}
