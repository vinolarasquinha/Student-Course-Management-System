import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatCardModule } from '@angular/material/card';

@Component({
  selector: 'app-course-list',
  standalone: true,
  imports: [CommonModule, MatCardModule],
  templateUrl: './course-list.html',
  styleUrls: ['./course-list.css']
})

export class CourseList {

  courses = [
    { id: 'C101', name: 'Data Structures', credits: 4 },
    { id: 'C102', name: 'Operating Systems', credits: 4 },
    { id: 'C103', name: 'Database Management', credits: 3 },
    { id: 'C104', name: 'Computer Networks', credits: 3 },
    { id: 'C105', name: 'Artificial Intelligence', credits: 4 },
    { id: 'C106', name: 'Machine Learning', credits: 4 },
    { id: 'C107', name: 'Cyber Security', credits: 3 }
  ];

}