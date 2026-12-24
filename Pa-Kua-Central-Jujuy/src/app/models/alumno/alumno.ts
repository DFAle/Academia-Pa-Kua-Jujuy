import { EstadoPago } from "../estadoPago/estado-pago";
import { Persona } from "../persona/persona";
import { Tutor } from "../tutor/tutor";

export class Alumno extends Persona{
    pais!: string;
    provincia!: string;
    ciudad!: string;
    direccion!: string;
    estaPago!: EstadoPago;
    tutor?: Tutor;      //el  ? es como propiedad opcional para cuando es mejor de edad

    constructor(){
        super();
        
    }
    // Edad calculada con la fecha de hoy (no se desactualiza)
    get edadActual(): number {
        if (!this.fechaNacimiento) return 0;
        const nac = typeof this.fechaNacimiento === 'string'
            ? new Date(this.fechaNacimiento.substring(0, 10) + 'T00:00:00')
            : new Date(this.fechaNacimiento);
        const hoy = new Date();

        let edad = hoy.getFullYear() - nac.getFullYear();
        const yaCumplio = hoy.getMonth() > nac.getMonth()
            || (hoy.getMonth() === nac.getMonth() && hoy.getDate() >= nac.getDate());
        if (!yaCumplio) edad--;
        return edad;
    }
    get esNino(): boolean {
        return !!this.fechaNacimiento && this.edadActual >= 5 && this.edadActual <= 12;
    }
}
