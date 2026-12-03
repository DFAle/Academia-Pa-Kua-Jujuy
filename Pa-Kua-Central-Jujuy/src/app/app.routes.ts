import { Routes } from '@angular/router';
import { Login } from './auth/login/login';
import { Home } from './home/home/home';
import { TablaProfesores } from './Tables/tabla-profesores/tabla-profesores';
import { RegisterProfesor } from './Forms/register-profesor/register-profesor';
import { TablaAlumnos } from './Tables/tabla-alumnos/tabla-alumnos';
import { TablaClases } from './Tables/tabla-clases/tabla-clases';
import { RegisterClases } from './Forms/register-clases/register-clases';
import { RegisterAlumno } from './Forms/register-alumno/register-alumno';
import { TablaInscripcion } from './Tables/tabla-inscripcion/tabla-inscripcion';
import { RegisterInscripcion } from './Forms/register-inscripcion/register-inscripcion';
export const routes: Routes = [
    {path:"",redirectTo:"home",pathMatch:"full"},   //cambiar por home
    {path:"gestionprofesores",component:TablaProfesores},
    {path:"gestionprofesores/registerProfesor/:id",component:RegisterProfesor},   
    {path:'Login',component: Login},
    {path:'home',component: Home},
    {path: "gestionClases", component: TablaClases},  
    {path: "registrarClases/:id", component: RegisterClases},
    {path:"gestionAlumnos",component:TablaAlumnos},
    {path:"gestionAlumnos/registerAlumno/:id",component:RegisterAlumno},       //registerAlumno/:id
//  {path:"gestionAlumnos/registerAlumno/:id",component:RegisterAlumno}  
    {path:"gestionInscripcion",component:TablaInscripcion},
    {path:"gestionInscripcion/registerInscripcion/:id",component:RegisterInscripcion},
      
];
