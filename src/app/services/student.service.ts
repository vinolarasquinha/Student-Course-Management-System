import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Student } from './student';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class StudentService {

  private apiUrl = 'assets/data/students.json';

  students: Student[] = [ { id:1, name:'Rahul Sharma', department:'Computer Science', semester:5, email:'rahul.sharma@university.edu', status:'Active'},
    { id:2, name:'Ananya Reddy', department:'Electronics', semester:4, email:'ananya.reddy@university.edu', status:'Active'},
    { id:3, name:'Arjun Mehta', department:'Mechanical', semester:6, email:'arjun.mehta@university.edu', status:'Active'},
    { id:4, name:'Priya Nair', department:'Information Technology', semester:3, email:'priya.nair@university.edu', status:'Active'},
    { id:5, name:'Karthik Iyer', department:'Civil', semester:7, email:'karthik.iyer@university.edu', status:'Active'}];

  constructor(private http: HttpClient) {}

  getStudents(): Observable<Student[]> {

    if (this.students.length === 0) {
      return this.http.get<Student[]>(this.apiUrl);
    }

    return new Observable(observer => {
      observer.next(this.students);
      observer.complete();
    });
  }

  addStudent(student: Student) {
    this.students.push(student);
  }

}