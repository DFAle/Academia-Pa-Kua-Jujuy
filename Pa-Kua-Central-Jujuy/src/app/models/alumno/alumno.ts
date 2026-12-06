import { EstadoPago } from "../estadoPago/estado-pago";
import { Persona } from "../persona/persona";
import { Tutor } from "../tutor/tutor";

export class Alumno extends Persona{
    pais!: string;
    provincia!: string;
    ciudad!: string;
    direccion!: string;
    fechaNacimiento!: Date;
    esMenor!: boolean;
    estaPago!: EstadoPago;
    tutor?: Tutor;      //el  ? es como propiedad opcional para cuando es mejor de edad

    constructor(){
        super();
        
    }




}
