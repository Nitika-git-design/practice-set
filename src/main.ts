import 'zone.js';
import { Component } from '@angular/core';
import { bootstrapApplication } from '@angular/platform-browser';

@Component({
  selector: 'app-root',
  standalone: true,
  template: `
    <h1>Hello from {{ name }}!</h1>
    <a target="_blank" href="https://angular.dev/overview">
    </a>
    <p>Welcome, {{name+ ' '+ '(roll no):'+ rollNo}}</p>
    <p>Grade: {{getGrade()}}</p>
    <p>Date:{{getTodaysDate()}}</p>
  `,
})
export class App {
  name = 'Nitika';
  rollNo = 2;
  getGrade() {
    return 'A+';
  }
  getTodaysDate(){
    return new Date().toLocaleDateString();
  }
}

bootstrapApplication(App);
