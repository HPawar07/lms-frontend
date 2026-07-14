import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-featured-categories',
  standalone: true,
  imports: [],
  templateUrl: './featured-categories.html',
  styleUrl: './featured-categories.scss',
})
export class FeaturedCategories {

  categories = [
    'Development',
    'Business',
    'Finance',
    'IT & Software',
    'Design',
    'Marketing',
    'Music',
    'Photography'
  ];

}
