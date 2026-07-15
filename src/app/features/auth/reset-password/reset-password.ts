import { Component } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatLabel } from '@angular/material/form-field';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-reset-password',
  imports: [MatCardModule, MatFormFieldModule, MatLabel, RouterModule],
  templateUrl: './reset-password.html',
  styleUrl: './reset-password.scss',
})
export class ResetPassword {}
