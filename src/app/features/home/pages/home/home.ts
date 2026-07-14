import { Component } from '@angular/core';
import {HeroBanner} from "../../components/hero-banner/hero-banner";
import {FeaturedCategories} from "../../components/featured-categories/featured-categories";
import {FeaturedCourses} from "../../components/featured-courses/featured-courses";

@Component({
  selector: 'app-home',
  imports: [HeroBanner, FeaturedCategories, FeaturedCourses],
  templateUrl: './home.html',
  styleUrl: './home.scss',
})
export class Home {}
