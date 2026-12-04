import { Routes } from '@angular/router';
import { Partido } from './partido/partido';

export const routes: Routes = [
  { path: '', component: Partido},
  { path: '**', redirectTo: ''}
];
