import { Component } from '@angular/core';
import { Clases } from '../../models/clases/clases';
import { ClasesServices } from '../../services/clasesServices/clases-services';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { ProfesorService } from '../../services/MaestroService/maestro-service';


@Component({
  selector: 'app-tabla-clases',
  imports: [CommonModule],
  templateUrl: './tabla-clases.html',
  styleUrl: './tabla-clases.css',
})
export class TablaClases {
  clases!: Array<Clases>;
  
  constructor(private serviceClases: ClasesServices, private router:Router,private profesorService: ProfesorService) {
    this.clases = new Array<Clases>();  
    this.listarClases();
  //  this.iniciarVariable();
  }
  iniciarVariable() {
    this.clases = new Array<Clases>();
  } 
  listarClases() {
    this.clases = this.serviceClases.getClases();
    console.log(this.clases);
  }
  registrarClase(){
    this.router.navigate(['registrarClases',"0"]); 
  }
  modificiarClase(id: string){
    this.router.navigate(['registrarClases',id]);   
  }
  eliminarClase(id: string): void{
    this.serviceClases.deleteClase(id);
    console.log(this.clases);
  }
  getCupoTotal(clase: Clases): number {
    if (!clase.cronograma || clase.cronograma.length === 0) {
      return clase.cupoMaximo || 0;
    }
    return clase.cronograma.reduce(
      (total, h) => total + (Number(h.cupoPorHorario) || 0),
      0
    );
  }

  getInscriptosTotales(clase: Clases): number {
    if (clase.cronograma?.some((h) => h.inscriptos !== undefined)) {
      return clase.cronograma.reduce(
        (total, h) => total + (Number(h.inscriptos) || 0),
        0
      );
    }
    return clase.alumnos?.length || 0;
  }

}
