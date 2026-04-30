import { Routes } from '@angular/router';
import { IncidentListComponent } from './components/incident-list/incident-list.component';
import { IncidentDetailComponent } from './components/incident-detail/incident-detail.component';

export const routes: Routes = [
  { path: '', component: IncidentListComponent },
  { path: 'detalle', component: IncidentDetailComponent },
  { path: '**', redirectTo: '' },
];
