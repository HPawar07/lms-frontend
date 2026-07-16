import { Component, inject } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatOptionModule } from '@angular/material/core';
import { RouterModule } from '@angular/router';
import { MatSelectModule } from '@angular/material/select';
import { AuthService, RegisterRequest } from '../../../services/auth.service';
import { Router } from "@angular/router";
import { ReactiveFormsModule } from "@angular/forms";
import { FormBuilder, Validators } from "@angular/forms";
@Component({
  selector: 'app-register',
  standalone: true,
  imports: [
    MatCardModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatOptionModule,
    RouterModule,
    MatSelectModule,
    ReactiveFormsModule,
  ],
  templateUrl: './register.html',
  styleUrl: './register.scss',
})
export class Register {
  private authService = inject(AuthService);
  private router = inject(Router);
  private fb = inject(FormBuilder);

  model = {
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    role: 'STUDENT'
  };

  registerForm = this.fb.group({

    firstName: ['', Validators.required],

    lastName: ['', Validators.required],

    email: ['', [Validators.required, Validators.email]],

    password: ['', [Validators.required, Validators.minLength(6)]],

    confirmPassword: ['', Validators.required],

    role: ['STUDENT', Validators.required]

  });

  register(): void {

    if (this.registerForm.invalid) {
      this.registerForm.markAllAsTouched();
      return;
    }

    if (
      this.registerForm.value.password !==
      this.registerForm.value.confirmPassword
    ) {
      alert('Passwords do not match');
      return;
    }

    const request: RegisterRequest = {

      firstName: this.registerForm.value.firstName!,

      lastName: this.registerForm.value.lastName!,

      email: this.registerForm.value.email!,

      password: this.registerForm.value.password!,

      role: this.registerForm.value.role as
        'ADMIN' | 'INSTRUCTOR' | 'STUDENT'

    };

    this.authService.register(request).subscribe({

      next: () => {

        alert('Registration Successful');

        this.router.navigate(['/auth/login']);

      },

      error: (error) => {

        console.error(error);

        alert(error.error?.message || 'Registration Failed');

      }

    });
  }
}
