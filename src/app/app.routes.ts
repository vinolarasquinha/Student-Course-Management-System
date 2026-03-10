import { Routes } from '@angular/router';

import { Home } from './components/home/home';
import { StudentList } from './components/student-list/student-list';
import { CourseList } from './components/course-list/course-list';
import { EnrollStudent } from './components/enroll-student/enroll-student';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'students', component: StudentList },
  { path: 'courses', component: CourseList },
  { path: 'enroll', component: EnrollStudent }
];