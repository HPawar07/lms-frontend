import { Component } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatCardModule } from '@angular/material/card';
import { CommonModule } from '@angular/common';
import { MatProgressBarModule } from '@angular/material/progress-bar';

interface Activity {

  icon: string;

  title: string;

  date: string;

}

@Component({
  selector: 'app-recent-activity',
  imports: [MatIconModule, MatCardModule, CommonModule, MatProgressBarModule],
  templateUrl: './recent-activity.html',
  styleUrl: './recent-activity.scss',
})
export class RecentActivity {

  activities: Activity[] = [

    {
      icon: 'school',
      title: 'Enrolled in Java Masterclass',
      date: 'Today'
    },

    {
      icon: 'quiz',
      title: 'Completed Spring Security Quiz',
      date: 'Yesterday'
    },

    {
      icon: 'workspace_premium',
      title: 'Earned Java Basics Certificate',
      date: '2 days ago'
    },

    {
      icon: 'play_circle',
      title: 'Started Angular 22 Course',
      date: '3 days ago'
    }

  ];
}
