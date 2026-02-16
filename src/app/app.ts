import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Student } from './services/student';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './app.html'
})
export class App implements OnInit {

  students: any[] = [];

  constructor(private student: Student) {}

   async ngOnInit(): Promise<void> {
    console.log("ngOnInit running...");
    await this.loadStudents();
    
  }

  // async loadStudents() {
  //   await this.studentService.getStudents().subscribe({
  //     next: (data: any) => {
  //       this.students = data;
  //       console.log(this.students);
  //     },
  //     error: (err) => {
  //       console.error('Error fetching students:', err);
  //     }
  //   });
  // }
  async loadStudents() {
  try {
    this.students = await this.student.getStudents();
    console.log(this.students?.length);
  } catch (error) {
    console.error("Error fetching students:", error);
  }
}

}
