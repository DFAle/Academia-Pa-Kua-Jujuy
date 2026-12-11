import { Component } from '@angular/core';
import { ActivatedRoute, Route, Router } from '@angular/router';
import { ProfesorService } from '../../services/MaestroService/maestro-service';
import { Profesor } from '../../models/maestro/maestro';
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
  dniRepetido: boolean = false;
  fotoPreview: string | ArrayBuffer | null = null;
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
 onFileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    if (input.files && input.files[0]) {
      const reader = new FileReader();
      reader.onload = () => {
        this.fotoPreview = reader.result;
        // Si tu modelo Profesor tiene campo foto, podés guardarlo acá también:
        // (this.profesor as any).foto = this.fotoPreview;
      };
      reader.readAsDataURL(input.files[0]);
    }
  }
  verificarDni(): void {
    const listaProfesores = this.serviceProfesor.getProfesores();

    // Buscamos si algún profesor tiene el mismo documento (ignorando al mismo profesor si estamos editando)
    const encontrado = listaProfesores.find(
      (p) => p.documento === this.profesor.documento && p._id !== this.profesor._id
    );

    // Si lo encontró, dniRepetido pasa a true. Si no, false.
    this.dniRepetido = encontrado != undefined;
  }

  volver() {
    this.router.navigate(['/gestionprofesores']);
  }
  agregarProfesor(){
    this.serviceProfesor.addProfesor(this.profesor);
    this.router.navigate(["/gestionprofesores"])
  }
  cargarProfesor(id: string) {
    const profesorOriginal = this.serviceProfesor.getProfesor(id)!;
    this.profesor = { ...profesorOriginal };
    this.fotoPreview = (this.profesor as any).foto || null;
  }
  actualizarProfesor(){
    this.serviceProfesor.updateProfesor(this.profesor);
    this.router.navigate(["/gestionprofesores"])
  }
}
