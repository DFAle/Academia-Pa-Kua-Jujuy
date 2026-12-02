import { EstadoPago } from "../estadoPago/estado-pago";
import { Persona } from "../persona/persona";

export class Alumno extends Persona{
    pais!: string;
    provincia!: string;
    ciudad!: string;
    direccion!: string;
    documento!: string;
    fechaNacimiento!: Date;
    esMenor!: boolean;
    estaPago!: EstadoPago;

    constructor(){
        super();
    }




}
