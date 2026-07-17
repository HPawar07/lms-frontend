import { Component } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { CommonModule } from '@angular/common';
import { MatButtonModule } from '@angular/material/button';

interface RecommendedCourse {

  id: number;

  title: string;

  instructor: string;

  rating: number;

  price: number;

}

@Component({
  selector: 'app-recommended-courses',
  imports: [MatIconModule, MatCardModule, CommonModule, MatButtonModule],
  templateUrl: './recommended-courses.html',
  styleUrl: './recommended-courses.scss',
})
export class RecommendedCourses {
  courses: RecommendedCourse[] = [

    {
      id: 1,
      title: 'Spring Boot Masterclass',
      instructor: 'John Smith',
      rating: 4.8,
      price: 799
    },

    {
      id: 2,
      title: 'Angular 22 Complete Guide',
      instructor: 'David Warner',
      rating: 4.9,
      price: 999
    },

    {
      id: 3,
      title: 'React From Scratch',
      instructor: 'James Anderson',
      rating: 4.7,
      price: 699
    }

  ];

}
