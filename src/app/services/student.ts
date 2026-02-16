import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { firstValueFrom } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class Student {
  private apiUrl = 'https://localhost:7028/api/Student';

  constructor(private http: HttpClient) { }

 async getStudents(): Promise<any> {
  const students = await firstValueFrom(this.http.get(this.apiUrl));
  console.log("students: ", students);
    return students;
  }

 


  addStudent(student: any): Observable<any> {
    return this.http.post(this.apiUrl, student);
  }
  
}
