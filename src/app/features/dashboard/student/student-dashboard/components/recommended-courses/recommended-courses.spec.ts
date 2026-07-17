import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RecommendedCourses } from './recommended-courses';

describe('RecommendedCourses', () => {
  let component: RecommendedCourses;
  let fixture: ComponentFixture<RecommendedCourses>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RecommendedCourses],
    }).compileComponents();

    fixture = TestBed.createComponent(RecommendedCourses);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
