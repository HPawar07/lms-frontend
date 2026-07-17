import { Component } from '@angular/core';
import {DashboardHeader} from "./components/dashboard-header/dashboard-header";
import {ContinueLearning} from "./components/continue-learning/continue-learning";
import { RecentActivity } from './components/recent-activity/recent-activity';
import { RecommendedCourses } from './components/recommended-courses/recommended-courses';
import { StatisticsCards } from './components/statistics-cards/statistics-cards';

@Component({
  selector: 'app-student-dashboard',
  standalone: true,
  imports: [
    DashboardHeader,
    ContinueLearning,
    RecentActivity,
    RecommendedCourses,
    StatisticsCards
  ],
  templateUrl: './student-dashboard.html',
  styleUrl: './student-dashboard.scss',
})
export class StudentDashboard {}
