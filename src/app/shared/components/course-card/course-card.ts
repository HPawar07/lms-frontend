import { Component } from '@angular/core';
import {CommonModule} from "@angular/common";
import {Course} from "../../../core/models/course.model";
import {Input} from "@angular/core";

@Component({
  selector: 'app-course-card',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './course-card.html',
  styleUrl: './course-card.scss',
})
export class CourseCard {
  @Input({ required: true })
  course!: Course;}
