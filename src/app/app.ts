import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Todolist } from './todolist/todolist';
import { ConnexionUser } from "./connexion-user/connexion-user";
import { RouterLink, RouterOutlet } from '@angular/router';

@Component({
  selector: 'app-root',
  imports: [FormsModule, Todolist, ConnexionUser, RouterOutlet,RouterLink],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  title = "projet";
  variable = 17;

  estConnecte = false;
  
  doSomething(){console.log("coucou")};

}

export class AppComponent {
  
}
