  import { Injectable } from '@angular/core';
  import { Clases } from '../../models/clases/clases';
  import { ProfesorService } from '../MaestroService/maestro-service';
  import { Profesor } from '../../models/maestro/maestro';


  @Injectable({
    providedIn: 'root',
  })
  export class ClasesServices {
    clases: Array<Clases>;
    profesores!: Array<Profesor>;
    constructor(private profesorService: ProfesorService) {
      this.profesores = this.profesorService.getProfesores();
      this.clases = new Array<Clases>();
      this.clases = [
        {
          _id: '1',
          disciplina: 'Arte Marcial',
          categoria: 'Jovenes y Adultos', //niños o
          estado: true,
          //precioClase: 25000, // 1 8 12 16 20 24
          alumnos: [],
          profesores: [this.profesores[1]],
          cronograma: [
            { dia: 'Martes', horaInicio: '19:00', horaFin: '20:00',cupoPorHorario: 15 },
            { dia: 'Martes', horaInicio: '20:00', horaFin: '21:00',cupoPorHorario: 15 },
            { dia: 'Jueves', horaInicio: '19:00', horaFin: '20:00',cupoPorHorario: 15 },
            { dia: 'Jueves', horaInicio: '20:00', horaFin: '21:00',cupoPorHorario: 15 },
          ],
          cupoMaximo: 15,
          tipo: 'Ordinaria',
          plan: 'Grupal',
          promocion: false,
        },
        {
          _id: '2',
          disciplina: 'Arte Marcial',
          categoria: 'Niño', //niños o
          estado: true,
          //precioClase: 25000, // 1 8 12 16 20 24
          alumnos: [],
          profesores: [this.profesores[1]],
          cronograma: [
            { dia: 'Lunes', horaInicio: '19:00', horaFin: '20:00',cupoPorHorario: 15 },
            { dia: 'Miercoles', horaInicio: '19:00', horaFin: '20:00' ,cupoPorHorario: 15},
            { dia: 'Martes', horaInicio: '18:00', horaFin: '19:00',cupoPorHorario: 15 },
            { dia: 'Jueves', horaInicio: '18:00', horaFin: '19:00',cupoPorHorario: 15 },
            { dia: 'Sabado', horaInicio: '10:00', horaFin: '11:00',cupoPorHorario: 15},
            { dia: 'Sabado', horaInicio: '11:00', horaFin: '12:00',cupoPorHorario: 15}
          ],
          cupoMaximo: 15,
          tipo: 'Ordinaria',
          plan: 'Grupal',
          promocion: false,
        },
        
        {
          _id: '3',
          disciplina: 'Armas de Corte',
          categoria: 'Jovenes y Adultos',
          estado: true,
          alumnos: [],
          profesores: [this.profesores[1]],
          cronograma: [
            { dia: 'Martes', horaInicio: '20:00', horaFin: '21:00',cupoPorHorario: 15 },
            { dia: 'Jueves', horaInicio: '20:00', horaFin: '21:00',cupoPorHorario: 15 },
          ],
          cupoMaximo: 15,
          tipo: 'Ordinaria',
          plan: 'Grupal',
          promocion: false,
        },
        {
          _id: '4',
          disciplina: 'Yoga Chino',
          categoria: 'Jovenes y Adultos',
          estado: true,
          alumnos: [],
          profesores: [this.profesores[1]],
          cronograma: [
            { dia: 'Lunes', horaInicio: '18:00', horaFin: '19:00',cupoPorHorario: 15 },
            { dia: 'Miércoles', horaInicio: '18:00', horaFin: '19:00',cupoPorHorario: 15 },
          ],
          cupoMaximo: 15,
          tipo: 'Ordinaria',
          plan: 'Grupal',
          promocion: false,
        },
        {
          _id: '5',
          disciplina: 'Tai Chi',
          categoria: 'Jovenes y Adultos',
          estado: true,
          alumnos: [],
          profesores: [this.profesores[2]],
          cronograma: [
            { dia: 'Lunes', horaInicio: '09:00', horaFin: '10:00' ,cupoPorHorario: 15},
            { dia: 'Miércoles', horaInicio: '09:00', horaFin: '10:00',cupoPorHorario: 15 },
            { dia: 'Viernes', horaInicio: '09:00', horaFin: '10:00',cupoPorHorario: 15 },
            { dia: 'Martes', horaInicio: '17:00', horaFin: '18:00',cupoPorHorario: 15 },
            { dia: 'Jueves', horaInicio: '17:00', horaFin: '18:00',cupoPorHorario: 15 },
          ],
          cupoMaximo: 15,
          tipo: 'Ordinaria',
          plan: 'Grupal',
          promocion: false,
        },
        {
          _id: '6',
          disciplina: 'Acrobacia',
          categoria: 'Jovenes y Adultos',
          estado: true,
          alumnos: [],
          profesores: [this.profesores[0]],
          cronograma: [
            { dia: 'Lunes', horaInicio: '10:00', horaFin: '11:00',cupoPorHorario: 15 },
            { dia: 'Miércoles', horaInicio: '10:00', horaFin: '11:00',cupoPorHorario: 15 },
            { dia: 'Lunes', horaInicio: '17:00', horaFin: '18:00',cupoPorHorario: 15 },
            { dia: 'Miércoles', horaInicio: '17:00', horaFin: '18:00',cupoPorHorario: 15 },
          ],
          cupoMaximo: 15,
          tipo: 'Ordinaria',
          plan: 'Grupal',
          promocion: false,
        },
        {
          _id: '7',
          disciplina: 'Acrobacia',
          categoria: 'Niño',
          estado: true,
          alumnos: [],
          profesores: [this.profesores[0]],
          cronograma: [
            { dia: 'Sabado', horaInicio: '09:00', horaFin: '10:00',cupoPorHorario: 15},
          ],
          cupoMaximo: 15,
          tipo: 'Ordinaria',
          plan: 'Grupal',
          promocion: false,
        },
        {
          _id: '8',
          disciplina: 'Arqueria Tradicional',
          categoria: 'Jovenes y Adultos',
          estado: true,
          alumnos: [],
          profesores: [this.profesores[3]],
          cronograma: [
            { dia: 'Lunes', horaInicio: '11:00', horaFin: '12:00',cupoPorHorario: 15},
            { dia: 'Lunes', horaInicio: '20:00', horaFin: '21:00',cupoPorHorario: 15 },
            { dia: 'Miércoles', horaInicio: '11:00', horaFin: '12:00',cupoPorHorario: 15 },
            { dia: 'Miércoles', horaInicio: '20:00', horaFin: '21:00',cupoPorHorario: 15 },
            { dia: 'Sabado', horaInicio: '12:00', horaFin: '13:00',cupoPorHorario: 15 },
            { dia: 'Sabado', horaInicio: '13:00', horaFin: '14:00',cupoPorHorario: 15 },
            { dia: 'Sabado', horaInicio: '16:00', horaFin: '17:00',cupoPorHorario: 15 },
            { dia: 'Sabado', horaInicio: '17:00', horaFin: '18:00',cupoPorHorario: 15 },
          ],
          cupoMaximo: 15,
          tipo: 'Ordinaria',
          plan: 'Grupal',
          promocion: false,
        },
      ];
    }
    getClases(): Array<Clases> {
      return this.clases;
    }

    getClase(id: string): Clases {
      let clase = this.clases.find((clase) => clase._id === id)!;
      return clase;
    }

    private calcularCupoTotal(clase: Clases): number {
      return (clase.cronograma || []).reduce(
        (acc, h) => acc + (Number(h.cupoPorHorario) || 0),
        0
      );
    }
    updateClase(clase: Clases): void {
      clase.cupoMaximo = this.calcularCupoTotal(clase);
      const index = this.clases.findIndex((c) => c._id === clase._id);
      if (index !== -1) {
        this.clases[index] = clase;
      }
    }

    addClass(clase: Clases): void {
      const maxId = this.clases.reduce(
      (max: number, item: Clases) => Math.max(max, Number(item._id) || 0),0);
      clase._id = String(maxId + 1);
      clase.cupoMaximo = this.calcularCupoTotal(clase);
      this.clases.push(clase);
    }
    deleteClase(id: string): void {
      const index = this.clases.findIndex((c) => c._id === id);
      if (index !== -1) {
        this.clases.splice(index, 1);
      }
    }

    
  }
