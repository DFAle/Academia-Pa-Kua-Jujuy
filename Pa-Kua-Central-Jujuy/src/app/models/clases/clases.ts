import { Alumno } from "../alumno/alumno";
import { Profesor } from "../maestro/maestro";

export interface HorarioClase {
  dia: string; // Ej: "Lunes"
  horaInicio: string; // Ej: "19:00"
  horaFin?: string; // Ej: "20:00" (opcional)
  cupoPorHorario: number;
  inscriptos?: number;
}
export class Clases {
  _id!: string;
  disciplina!: string; // Ej: "Arte Marcial", "Tai Chi", "Yoga Chino"
  categoria!: string;
  estado!: boolean;
  alumnos: Array<Alumno> = []; // IDs de los alumnos inscriptos en este turno 
  profesores: Array<Profesor> = []; // IDs de los profesores a cargo de este turno
  cronograma: HorarioClase[] = []; // Aquí resuelves el problema de múltiples días y horarios distintos:
  cupoMaximo!: number;
  tipo: string = '';
  plan: string = ''; // <-- Agrega esta línea
  promocion!: boolean;

  constructor() {
    this.estado = true;
  }
}
