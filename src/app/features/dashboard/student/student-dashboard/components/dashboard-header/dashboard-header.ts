import { Component, inject } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
@Component({
  selector: 'app-dashboard-header',
  imports: [MatIconModule, CommonModule],
  templateUrl: './dashboard-header.html',
  styleUrl: './dashboard-header.scss',
})
export class DashboardHeader {
  userName: string = 'Harshad';
  private router = inject(Router);

  becomeInstructor() {
    this.router.navigate(['/dashboard/student/become-instructor']);
  }

  stats = [
    {
      title: 'Enrolled Courses',
      value: 12,
      icon: 'menu_book'
    },
    {
      title: 'Completed Courses',
      value: 4,
      icon: 'task_alt'
    },
    {
      title: 'Certificates',
      value: 3,
      icon: 'workspace_premium'
    },
    {
      title: 'Learning Hours',
      value: 56,
      icon: 'schedule'
    }
  ];
}
