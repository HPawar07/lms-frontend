import { Component } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatCheckboxModule } from '@angular/material/checkbox';
import { FormBuilder, Validators } from "@angular/forms";
import { inject } from "@angular/core";
import { AuthService, LoginRequest } from "../../../services/auth.service";
import { Router } from "@angular/router";
import { ReactiveFormsModule } from "@angular/forms";
import { RouterLink } from '@angular/router';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [MatCardModule, MatFormFieldModule,
     MatCheckboxModule, ReactiveFormsModule,
      RouterLink, MatInputModule, MatButtonModule],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class Login {

  private fb = inject(FormBuilder);
  private authService = inject(AuthService);
  private router = inject(Router);

  loginForm = this.fb.group({

    email: ['', [Validators.required, Validators.email]],

    password: ['', Validators.required]

  });

  login(): void {

    if (this.loginForm.invalid) {
      this.loginForm.markAllAsTouched();
      return;
    }

    const request: LoginRequest = {

      email: this.loginForm.value.email!,

      password: this.loginForm.value.password!

    };

    this.authService.login(request).subscribe({

      next: (response) => {

        this.authService.saveToken(response.token);
        this.authService.saveRole(response.role);
        
        switch (response.role) {

          case 'ADMIN':
            this.router.navigate(['/dashboard/admin']);
            break;

          case 'INSTRUCTOR':
            this.router.navigate(['/dashboard/instructor']);
            break;

          case 'STUDENT':
            this.router.navigate(['/dashboard/student']);
            break;

          default:
            this.router.navigate(['/']);
        }

      },

      error: (error) => {

        console.error(error);

        alert(error.error?.message || 'Invalid email or password');

      }

    });

  }
}
