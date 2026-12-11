import { Alumno } from "../alumno/alumno";
import { Clases, HorarioClase } from "../clases/clases";
import { Profesor } from "../maestro/maestro";
export class DetalleInscripcion {
    clase?: Clases;  // cada clase
    profesor?: Profesor;  //cada profesor y su propio paquete de esa clase
    cantidadClases!: number;   // cuántas clases del paquete toma con esta clase y este profe
    horarios:Array<HorarioClase> = [];
}
export class Inscripcion {
    _id!:string;
    alumno?: Alumno ;
    //clases:Array<Clases> = [];
    paquete?: number; // '8','12','16','20','24','Libre' (grupal) | '4','8','12','16' (particular). Vacío si es extraordinaria
    detalle: Array<DetalleInscripcion> = [];   // reemplaza a clases
    modalidad?:'Unitario' | 'Paquete';
    inscripcionImporte!:number;
    formaPago!:string;
    importe!:number;
    fechaPago!: Date;
    fechaVencimiento!: Date; 
    fichaMedica!:boolean;
}
