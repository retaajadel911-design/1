import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  imports: [FormsModule],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {

  teamMembers = [
    {
      id: 1,
      name: 'Ahmed',
      age: 28,
      department: 'Development',
      available: true
    },
    {
      id: 2,
      name: 'Sara',
      age: 24,
      department: 'Marketing',
      available: false
    },
    {
      id: 3,
      name: 'Esraa',
      age: 22,
      department: 'Design',
      available: true
    }
  ];

  departments = [
    'All Departments',
    'Development',
    'Marketing',
    'Design'
  ];

  selectedDepartment = 'All Departments';

  viewMode = 'card';

  newMember = {
    name: '',
    age: null,
    department: 'Development',
    available: true
  };

  toggleAvailability(member: any) {
    member.available = !member.available;
  }

addMember() {

  if (
    this.newMember.name.trim() === '' ||
    this.newMember.age === null
  ) {
    alert('Please enter name and age');
    return;
  }

  const newMember = {
    id: this.teamMembers.length + 1,
    name: this.newMember.name,
    age: this.newMember.age,
    department: this.newMember.department,
    available: this.newMember.available
  };

  this.teamMembers.push(newMember);

  this.newMember = {
    name: '',
    age: null,
    department: 'Development',
    available: true
  };
}
}
