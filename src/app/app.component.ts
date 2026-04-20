import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  // Properties required by your HTML
  rollNo: string = '';
  name: string = '';
  statement: string = 'Student Grade Calculation';
  marks: number | null = null;

  // Array to store the list of students
  records: any[] = [];

  // Function called by the Submit button
  addRecord() {
    if (this.rollNo && this.name && this.marks !== null) {
      let grade = '';
      let status = '';

      // Logic to determine Pass/Fail and Grade
      if (this.marks >= 35) {
        status = 'PASS';
        if (this.marks >= 90) grade = 'A+';
        else if (this.marks >= 80) grade = 'A';
        else if (this.marks >= 70) grade = 'B';
        else if (this.marks >= 50) grade = 'C';
        else grade = 'D';
      } else {
        status = 'FAIL';
        grade = 'F';
      }

      // Add to the table
      this.records.push({
        rollNo: this.rollNo,
        name: this.name,
        marks: this.marks,
        grade: grade,
        status: status
      });

      // Clear fields for next student
      this.rollNo = '';
      this.name = '';
      this.marks = null;
    } else {
      alert("Please fill in all details!");
    }
  }
}
