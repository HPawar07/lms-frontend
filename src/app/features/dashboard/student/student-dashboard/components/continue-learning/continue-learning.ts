import { Component } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { CommonModule } from '@angular/common';
import { MatProgressBarModule } from '@angular/material/progress-bar';

@Component({
  selector: 'app-continue-learning',
  imports: [MatIconModule, MatCardModule, CommonModule, MatProgressBarModule],
  templateUrl: './continue-learning.html',
  styleUrl: './continue-learning.scss',
})
export class ContinueLearning {
   courses = [

    {
      title: 'Java Masterclass',
      progress: 72
    },

    {
      title: 'Angular 22 Complete Guide',
      progress: 45
    },

    {
      title: 'Spring Boot Masterclass',
      progress: 18
    }

  ];
}
