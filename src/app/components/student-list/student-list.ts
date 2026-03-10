import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StudentService } from '../../services/student.service';
import { Student } from '../../services/student';
import { MatCardModule } from '@angular/material/card';

@Component({
  selector: 'app-student-list',
  standalone: true,
  imports: [CommonModule, MatCardModule],
  templateUrl: './student-list.html',
  styleUrls: ['./student-list.css']
})
export class StudentList implements OnInit {

  students: Student[] = [];
  selectedStudent!: Student;

  constructor(
    private studentService: StudentService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit() {
    this.studentService.getStudents().subscribe(data => {
      console.log("Students loaded:", data);
      this.students = data;
      this.cdr.detectChanges();   // 🔥 forces UI update
    });
  }

  selectStudent(student: Student) {
    this.selectedStudent = student;
  }

}