import { Injectable } from '@angular/core';
import { Profesor } from '../../models/profesor/profesor';

@Injectable({
  providedIn: 'root',
})
export class ProfesorService {
  //crud 
  profesor:Array<Profesor>
  constructor(){
    //this.profesor = new Array<Profesor>();
    this.profesor = [
      {
        "_id": "1",
        "nombre": "Juan",
        "apellido": "Perez",
        "documento": [
          "12345678",
        ],
        "telefono": "123456789",
        "email": "test@gmail.com",
        "graduacion":"Profesor de Pa-Kua",
        "foto": "https://www.w3schools.com/howto/img_avatar.png",
        "edad":30,
        "clases": [
          "Clase 1",
        ],
        activo:true,
      },
      {
        "_id": "2",
        "nombre": "Enzo",
        "apellido": "Fernandez",
        "documento": [
          "12345678",
        ],
        "telefono": "123456789",
        "email": "enzo@gmail.com",
        "graduacion":"Profesor de Pa-Kua",
        "foto": "https://www.w3schools.com/howto/img_avatar.png",
        "edad":45,
        "clases": [
          "Clase 2"
        ],
        activo:false,
      }
    ]
  }


  getProfesores(){   // returnoa muchos profesores.
    return this.profesor;
  }

  getProfesor(id: string){   //returno 1 solo profesor
    //busco el objeto en el array que conincidacon el id pasado.
    let profesor = this.profesor.find(profesor => profesor._id === id)
    //returno el objeto
    return profesor; 
  }

  addProfesor(profesor:Profesor){
    // busco el id más alto que existe y le sumo 1
    const maxId = this.profesor.reduce(
     (max, p) => Math.max(max, Number(p._id) || 0),0
    );

    profesor._id = String(maxId + 1);   // lo guardo como string, igual que el resto
    this.profesor.push(profesor);
  }

  updateProfesor(profesor:Profesor){
    this.profesor = this.profesor.map( b => b._id === profesor._id ? profesor : b);
  }

  deleteProfesor(id:string){
    this.profesor = this.profesor.filter(b => b._id !== id);
  }

}
