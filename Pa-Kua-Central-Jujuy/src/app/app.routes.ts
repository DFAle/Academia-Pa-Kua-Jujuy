import { Routes } from '@angular/router';
import { Login } from './auth/login/login';
import { Home } from './home/home/home';
import { TablaProfesores } from './Tables/tabla-maestro/tabla-maestro';
import { RegisterProfesor } from './Forms/register-profesor/register-profesor';
import { TablaAlumnos } from './Tables/tabla-alumnos/tabla-alumnos';
import { TablaClases } from './Tables/tabla-clases/tabla-clases';
import { RegisterClases } from './Forms/register-clases/register-clases';
import { RegisterAlumno } from './Forms/register-alumno/register-alumno';
import { TablaInscripcion } from './Tables/tabla-inscripcion/tabla-inscripcion';
import { RegisterInscripcion } from './Forms/register-inscripcion/register-inscripcion';
import { GestionAlumnosComponent } from './pages/gestion-alumnos/gestion-alumnos';
export const routes: Routes = [

    { path: "", redirectTo: "home", pathMatch: "full" },   //cambiar por home
    { path: 'home', component: Home },
    { path: 'Login', component: Login },

    { path: "gestionprofesores", component: TablaProfesores },
    { path: "gestionprofesores/registerProfesor/:id", component: RegisterProfesor },

    { path: "gestionAlumnos", component: TablaAlumnos },
    { path: "gestionAlumnos/registerAlumno/:id", component: RegisterAlumno },       //registerAlumno/:id
    //{path:"gestionAlumnos/registerAlumno/:id",component:RegisterAlumno}  

    { path: "gestionClases", component: TablaClases },
    { path: "registrarClases/:id", component: RegisterClases },


    { path: "gestionInscripcion", component: TablaInscripcion },
    { path: "gestionInscripcion/registerInscripcion/:id", component: RegisterInscripcion },
    { path: 'gestion-alumnos', component: GestionAlumnosComponent }

];
