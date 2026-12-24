import { Persona } from "../persona/persona";

export class Profesor extends Persona { 
    graduacion!:string;
    foto!:string;
   // clases!:Array<any>;   //cambiar por clase;
    
    constructor(){
        super();
    }

}
