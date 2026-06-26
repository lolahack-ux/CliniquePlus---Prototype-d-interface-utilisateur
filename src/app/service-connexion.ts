import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';

@Service()
export class ServiceConnexion {

    private http = inject(HttpClient)

    url : string = `http://localhost:3000/api/users/login`;


    login(mail: string, pass: string) {
        return this.http.post(this.url, { mail, pass });
    }
}

