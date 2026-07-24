import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder,ReactiveFormsModule, Validators } from '@angular/forms';
import { MatCardModule } from '@angular/material/card';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../../../services/auth.service';
import { InstructorService } from '../../../../services/instructor.service';
import { BecomeInstructorRequest } from '../../../../features/dashboard/student/become-instructor/become-instructor-request';

@Component({
  selector: 'app-become-instructor',
  imports: [CommonModule,ReactiveFormsModule,MatButtonModule,
    MatCardModule,MatInputModule,MatFormFieldModule],
  templateUrl: './become-instructor.html',
  styleUrl: './become-instructor.scss',
})
export class BecomeInstructor {

   private fb = inject(FormBuilder);
   private readonly instructorService = inject(InstructorService)
   private readonly authService = inject(AuthService)
   private readonly router = inject(Router)
   isSubmitting = false

  instructorForm = this.fb.group({

    headline: ['', [
      Validators.required,
      Validators.maxLength(100)
    ]],

    biography: ['', [
      Validators.required,
      Validators.maxLength(1000)
    ]],

    yearsOfExperience: ['', [
      Validators.required
    ]]

  });

  onSubmit(): void {

  if (this.instructorForm.invalid) {

    this.instructorForm.markAllAsTouched();

    return;

  }

  this.isSubmitting = true;

const formValue = this.instructorForm.getRawValue();

const request: BecomeInstructorRequest = {

  headline: formValue.headline!,

  biography: formValue.biography!,

  yearsOfExperience: Number(formValue.yearsOfExperience),

};
  this.instructorService
    .becomeInstructor(request)
    .subscribe({

      next: (response) => {

        this.authService.saveAuthentication(response);

        this.isSubmitting = false;

        this.router.navigate(['/dashboard/instructor']);

      },

      error: (error) => {

        this.isSubmitting = false;

        console.error(error);

      }

    });

}

}
