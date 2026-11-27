import { Component } from '@angular/core';

interface User {
  name: string;
  age: number;
  email: string;
}

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'pract2';
  users: User[] = [
    { name: 'Mark', age: 30, email: 'john.doe@example.com' },
    { name: 'Max', age: 25, email: 'jane.smith@example.com' },
    { name: 'Ivan', age: 25, email: 'jane.smith@example.com' }

  newUser: string = '';
  newAge: number | null = null;
  newEmail: string = '';
  number | null = null;

  addUser(): void {
    if (this.newUser.trim() === '' || this.newAge === null || this.newEmail.trim() === '') {
      return;
    }
    const user: User = {
      name: this.newUser,
      age: this.newAge,
      email: this.newEmail
    };
    this.users.push(user);
    this.newUser = '';
    this.newAge = null;
    this.newEmail = '';
  }
}
  name: this.newName,
  age: this.newAge,
  grade: this.newGrade
};

this.students.push(student);

this.newName = '';
this.newAge = null;
this.newGrade = null;
}
deleteStudent(index: number): void { this.students.splice(index, 1); } }