import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ConnexionUser } from './connexion-user/connexion-user';

@Injectable({
  providedIn: 'root',
})
export class ServiceConnexion {

    constructor(private http: HttpClient){};

    url : string = `http://localhost:3000/api/users/login`;


    login(email: string, pass: string) {
        return this.http.post(this.url, { email, pass });
    }
}

