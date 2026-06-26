import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { UserService } from '../user-service';

@Component({
  selector: 'app-todolist',
  imports: [FormsModule],
  templateUrl: './todolist.html',
  styleUrl: './todolist.scss',
})
export class Todolist {
  constructor(protected userService : UserService) {}
 
  load() {
    this.userService.getUsers().subscribe({
      next: users => console.log(users),
      error: err => console.error(err)
    });
  }

  addedTask =""; 
    
  tasks = [
  {"name":"Manger",id:crypto.randomUUID(), "done":false, "modif":false},
  {"name":"Boire",id:crypto.randomUUID(), "done":false, "modif":false},
  {"name":"Dormir",id:crypto.randomUUID(), "done":true, "modif":false},
  {"name":"Aller en formation",id:crypto.randomUUID(), "done":false, "modif":false}
];
  
addTask(){this.tasks.push({"name":this.addedTask, id : crypto.randomUUID(), "done":false, "modif":false})};

deleteTask(id : string){this.tasks = this.tasks.filter(task => task.id !== id)};
}
