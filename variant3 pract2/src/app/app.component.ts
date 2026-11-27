import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

interface Student {
    name: string;
    age: number;
    grade: number;
}

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})

export class AppComponent {
    
    students: Student[] = [
        { name: 'Анна', age: 18, grade: 11 },
        { name: 'Максим', age: 17, grade: 7 },
        { name: 'Олег', age: 18, grade: 5 }
    ];
    
    newName: string = ''; 
    newAge: number | null = null; 
    newGrade: number | null = null;

    addStudent(): void {
        if (
            this.newName.trim() === '' || this.newAge === null || this.newGrade === null ) { 
                return; }
                
        const student: Student = {
            name: this.newName.trim(),
            age: this.newAge,
            grade: this.newGrade
        };

        this.students.push(student);

        this.newName = '';
        this.newAge = null;
        this.newGrade = null;
    }
    deleteStudent(index: number): void { this.students.splice(index, 1); }
}