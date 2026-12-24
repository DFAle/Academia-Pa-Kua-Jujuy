export abstract class Persona  {
    _id!: string;
    nombre!: string;
    apellido!: string;
    documento!: string;
    fechaNacimiento?: Date | string; 
    edad?: number;
    sexo?: string; //-
    email!: string;
    celular!: string;
    estado: boolean = true; 
    constructor(){

    }

}
