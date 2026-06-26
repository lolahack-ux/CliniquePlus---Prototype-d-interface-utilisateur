import { Routes } from '@angular/router';
import { Todolist } from './todolist/todolist';
import { ConnexionUser } from "./connexion-user/connexion-user";
import { Acceuil } from './acceuil/acceuil';

//app.routes.ts
export const routes: Routes = [
  { path: '', component: Acceuil },
  { path: 'Todolist', component: Todolist },
  { path: 'connect', component: ConnexionUser },
  
  { path: '**', redirectTo: '' }
];