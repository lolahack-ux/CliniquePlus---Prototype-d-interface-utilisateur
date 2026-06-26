import { Routes } from '@angular/router';
import { Todolist } from './todolist/todolist';
import { ConnexionUser } from "./connexion-user/connexion-user";

//app.routes.ts
export const routes: Routes = [
  { path: '', component: Todolist },
  { path: 'connect', component: ConnexionUser },
  { path: '**', redirectTo: '' }
];