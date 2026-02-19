import { Routes } from '@angular/router';
import { DashboardComponent } from './features/dashboard/dashboard.component';
import { PatientComponent } from './features/patient/patient.component';
import { DemandeRvComponent } from './features/demande-rv/demande-rv.component';
import { RvComponent } from './features/rv/rv.component';

export const routes: Routes = [
  { path: 'dash', component: DashboardComponent },
  { path: 'patients', component: PatientComponent },
  { path: 'demande-rv', component: DemandeRvComponent },
  { path: 'mes-rv', component: RvComponent },
  { path: '', redirectTo: 'dash', pathMatch: 'full' },
  { path: '**', redirectTo: 'dash' }
];