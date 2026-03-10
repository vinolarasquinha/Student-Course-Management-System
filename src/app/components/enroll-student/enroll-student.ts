import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { StudentService } from '../../services/student.service';
import { CommonModule } from '@angular/common';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { MatCardModule } from '@angular/material/card';

@Component({
  selector: 'app-enroll-student',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatSelectModule,
    MatCardModule
  ],
  templateUrl: './enroll-student.html',
  styleUrls: ['./enroll-student.css']
})

export class EnrollStudent {

 name:string='';
department:string='';
semester:number=1;
email:string='';

constructor(private studentService:StudentService){}

enrollStudent(){

this.studentService.getStudents().subscribe(students => {

const newStudent = {
id: students.length + 1,
name: this.name,
department: this.department,
semester: this.semester,
email: this.email,
status: 'Active'
};

this.studentService.addStudent(newStudent);

});

alert("Student Enrolled Successfully!");

this.name='';
this.department='';
this.semester=1;
this.email='';


  }

}