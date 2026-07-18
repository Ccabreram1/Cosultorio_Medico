import { Routes } from '@angular/router';

import { Login } from './pages/login/login';
import { Dashboard } from './pages/dashboard/dashboard';
import { Pacientes } from './pages/pacientes/pacientes';
import { PacienteForm } from './pages/paciente-form/paciente-form';
import { Citas } from './pages/citas/citas';
import { CitaForm } from './pages/cita-form/cita-form';
import { HistoriaClinica } from './pages/historia-clinica/historia-clinica';
import { AtencionMedica } from './pages/atencion-medica/atencion-medica';
import { Recetas } from './pages/recetas/recetas';
import { Inventario } from './pages/inventario/inventario';
import { Reportes } from './pages/reportes/reportes';
import { Usuarios } from './pages/usuarios/usuarios';

export const routes: Routes = [
    { path: 'login', component: Login },
    { path: 'dashboard', component: Dashboard },

    { path: 'pacientes', component: Pacientes },
    { path: 'pacientes/nuevo', component: PacienteForm },
    { path: 'pacientes/editar/:id', component: PacienteForm },

    { path: 'citas', component: Citas },
    { path: 'citas/nueva', component: CitaForm },
    { path: 'citas/editar/:id', component: CitaForm },

    { path: 'historia-clinica/:pacienteId', component: HistoriaClinica },
    { path: 'atencion-medica/:citaId', component: AtencionMedica },

    { path: 'recetas', component: Recetas },
    { path: 'inventario', component: Inventario },
    { path: 'reportes', component: Reportes },
    { path: 'usuarios', component: Usuarios },

    {
        path: 'atencion-medica/:citaId',
        component: AtencionMedica
    },
    {
        path: 'atencion-medica/:citaId',
        component: AtencionMedica
    },

    { path: '', redirectTo: 'login', pathMatch: 'full' },
    { path: '**', redirectTo: 'login' }
];