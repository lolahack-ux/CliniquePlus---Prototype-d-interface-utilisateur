import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ServiceConnexion } from '../service-connexion';


@Component({
  selector: 'app-connexion-user',
  imports: [FormsModule],
  templateUrl: './connexion-user.html',
  styleUrl: './connexion-user.scss',
})
export class ConnexionUser {
  userEmail: string = '';
  userPass: string = '';

  // INJECTION service 
  constructor (private serviceConnexion : ServiceConnexion) {}

  action() {
    // récup la requete
    this.serviceConnexion
    .login(this.userEmail,this.userPass)
    .subscribe({
      next: users => console.log(users),
      error: err => console.error(err)
    })
    // consommer la requête 
  }


  // connectMail(): void {
  //   console.log(this.userMail);
  // }
  // connectPass(): void {
  //   console.log(this.userPass);
  // }

}
