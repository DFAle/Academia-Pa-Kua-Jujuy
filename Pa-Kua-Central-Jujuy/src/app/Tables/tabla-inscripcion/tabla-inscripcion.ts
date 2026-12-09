import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { InscripcionService } from '../../services/inscripcionService/inscripcion-service';
import { Inscripcion } from '../../models/inscripcion/inscripcion';
import { Router } from '@angular/router';

@Component({
  selector: 'app-tabla-inscripcion',
  imports: [CommonModule,],
  templateUrl: './tabla-inscripcion.html',
  styleUrl: './tabla-inscripcion.css',
})
export class TablaInscripcion {
  inscripciones: Array<Inscripcion>;

  constructor(private inscripcionService: InscripcionService,private router:Router){
    this.inscripciones = new Array<Inscripcion>(); 
    this.listarInscripciones();
  }

  listarInscripciones(){
   this.inscripciones = this.inscripcionService.getInscripciones();
   console.log(this.inscripciones);
  }

  nuevaInscripcion(){
    console.log("ir a formulario de inscripcion");
    this.router.navigate(['/gestionInscripcion/registerInscripcion',"0"])
  }

  modificarInscripcion(_id:string){
    this.router.navigate(['/gestionInscripcion/registerInscripcion',_id])
  }

  eliminarInscripcion(_id:string){
    this.inscripcionService.deleteInscripcion(_id);
    this.listarInscripciones();
    console.log('borrado')
  }
}
