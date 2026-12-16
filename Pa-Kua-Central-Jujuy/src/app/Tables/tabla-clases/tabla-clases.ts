import { Component } from '@angular/core';
import { Clases } from '../../models/clases/clases';
import { ClasesServices } from '../../services/clasesServices/clases-services';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { InscripcionService } from '../../services/inscripcionService/inscripcion-service';

@Component({
  selector: 'app-tabla-clases',
  imports: [CommonModule],
  templateUrl: './tabla-clases.html',
  styleUrl: './tabla-clases.css',
})
export class TablaClases {
  clases: Array<Clases> = [];

  constructor(private serviceClases: ClasesServices, private router: Router,private inscripcionService: InscripcionService) {
    this.listarClases();
  }

  listarClases(): void {
    this.inscripcionService.actualizarEstadosAlumnos();
    this.clases = this.serviceClases.getClases();
    console.log(this.clases);
  }

  registrarClase(): void {
    this.router.navigate(['registrarClases', '0']);
  }

  modificiarClase(id: string): void {
    this.router.navigate(['registrarClases', id]);
  }

  eliminarClase(id: string): void {
    this.serviceClases.deleteClase(id);
    this.inscripcionService.actualizarEstadosAlumnos();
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
   return (clase.cronograma ?? []).reduce((total, h) => total + (Number(h.inscriptos) || 0), 0);
  }
}