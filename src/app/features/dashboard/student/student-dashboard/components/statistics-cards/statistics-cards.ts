import { Component } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-statistics-cards',
  imports: [MatIconModule, MatCardModule, CommonModule],
  templateUrl: './statistics-cards.html',
  styleUrl: './statistics-cards.scss',
})
export class StatisticsCards {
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
