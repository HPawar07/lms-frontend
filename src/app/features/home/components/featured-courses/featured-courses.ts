import { Component } from '@angular/core';
import { CourseCard } from '../../../../shared/components/course-card/course-card';
import { Course } from '../../../../core/models/course.model';
import { Card } from '../../../../shared/components/card/card';

@Component({
  selector: 'app-featured-courses',
  standalone: true,
  imports: [CourseCard, Card],
  templateUrl: './featured-courses.html',
  styleUrl: './featured-courses.scss',
})
export class FeaturedCourses {

  courses: Course[] = [

    {
      id:1,
      title:'Java 21 Masterclass',
      instructor:'Harshad Paradkar',
      image:'/images/java-course.jpg',
      rating:4.8,
      students:125000,
      price:699,
      category:'Development',
      bestseller:true
    },

    {
      id:2,
      title:'Angular 22 Complete Guide',
      instructor:'Harshad Paradkar',
      image:'/images/angular-course.jpg',
      rating:4.7,
      students:98000,
      price:799,
      category:'Development',
      bestseller:true
    },

    {
      id:3,
      title:'Spring Boot Microservices',
      instructor:'Harshad Paradkar',
      image:'/images/spring-course.jpg',
      rating:4.9,
      students:145000,
      price:899,
      category:'Development'
    },

    {
      id:4,
      title:'Docker & Kubernetes',
      instructor:'Harshad Paradkar',
      image:'/images/docker-course.jpg',
      rating:4.8,
      students:87000,
      price:999,
      category:'DevOps'
    }

  ];
}
