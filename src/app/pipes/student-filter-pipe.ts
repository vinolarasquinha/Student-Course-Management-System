import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'studentFilter',
  standalone: true
})
export class StudentFilterPipe implements PipeTransform {

  transform(students: any[], searchText: string): any[] {

    if (!searchText) {
      return students;
    }

    return students.filter(student =>
      student.name.toLowerCase().includes(searchText.toLowerCase())
    );

  }

}