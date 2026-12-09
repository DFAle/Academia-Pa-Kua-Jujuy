import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { ProfesorService } from '../../services/MaestroService/maestro-service';
import { Profesor } from '../../models/maestro/maestro';
import { CommonModule } from '@angular/common';
import { ClasesServices } from '../../services/clasesServices/clases-services';
import { Clases } from '../../models/clases/clases';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-tabla-profesores',
  imports: [CommonModule, FormsModule],
  templateUrl: './tabla-maestro.html',
  styleUrl: './tabla-maestro.css',
})
export class TablaProfesores {

  profesores:Array<Profesor>
  clases: Array<Clases> 
  claseSeleccionada: string = ''; 
  constructor(private profesorService : ProfesorService,private router:Router, private serviceClases: ClasesServices){   //inyecto el service para usarlo 
    this.clases = new Array<Clases>;
    this.profesores = new Array<Profesor>();
    this.listarProfesores();
    this.listarClases();
     
  }
  listarProfesores(){
    //llamo al service
    this.profesores = this.profesorService.getProfesores();
    console.log(this.profesores);
  }
  // <-- 4. Método muy simple para filtrar la tabla según la clase elegida
  filtrarPorClase(): void {
    // Si eligió "Todas las clases" (valor vacío), volvemos a cargar todos los profes
    if (this.claseSeleccionada === '') {
      this.listarProfesores();
      return;
    }

    // Buscamos la clase elegida por su _id
    const claseEncontrada = this.clases.find((c) => c._id === this.claseSeleccionada);

    // Si existe, mostramos en la tabla solo los profesores de esa clase
    if (claseEncontrada) {
      this.profesores = claseEncontrada.profesores;
    }
  }
  nuevoProfesor(){
    console.log("ir al formulario del profesor");
    this.router.navigate(["gestionprofesores/registerProfesor","0"]); 

  }
  modificarProfesor(id:string){
    console.log("ir al formulario del profesor");
    this.router.navigate(["/gestionprofesores/registerProfesor",id]); 
  }
  eliminarProfesor(_id: string) {
    this.profesorService.deleteProfesor(_id);
    this.filtrarPorClase(); // Mantiene el filtro actual después de eliminar
  }
  listarClases(){
    this.clases = this.serviceClases.getClases();
  }
  alumnosTotalesPorProfes(profe: Profesor): number {
    const idsUnicos = new Set<string>();
    for (const clase of this.serviceClases.getClases()) {
      const estaElProfe = clase.profesores.some(
        (p: any) => p._id === (profe as any)._id || p.nombre === profe.nombre,
      );
      if (estaElProfe) {
        for (const al of clase.alumnos) {
          idsUnicos.add(al._id);
        }
      }
    }
    return idsUnicos.size;
  }
}
