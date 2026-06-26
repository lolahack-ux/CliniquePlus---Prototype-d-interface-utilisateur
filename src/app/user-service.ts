import { signal } from '@angular/core';
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root',
})

export class UserService {
    variable = signal(7);

    constructor(private http: HttpClient){};


    incrementeVariable(){
        this.variable.update((v) => v+1);
        return this.variable
    }

    getUsers() {
    return this.http.get('https://jsonplaceholder.typicode.com/users');
    }

    retourneVariable(){
        
        console.log(this.variable)
        return this.variable
    }
}





 