import { Routes } from '@angular/router';
import { Home } from "./features/home/pages/home/home";
import { PublicLayout } from "./layout/public-layout/public-layout";
import { AuthLayout } from "./layout/auth-layout/auth-layout";
import { Login } from "./features/auth/login/login";
import { Register } from "./features/auth/register/register";
import { ForgotPassword } from "./features/auth/forgot-password/forgot-password";
import { ResetPassword } from "./features/auth/reset-password/reset-password";
import { DashboardLayout } from "./layout/dashboard-layout/dashboard-layout";
import { StudentDashboard } from "./features/dashboard/student/student-dashboard/student-dashboard";
import { InstructorDashboard } from "./features/dashboard/instructor/instructor-dashboard/instructor-dashboard";
import { AdminDashboard } from "./features/dashboard/admin/admin-dashboard/admin-dashboard";
import { authGuard } from "./core/guards/auth-guard";
import { roleGuard } from "./core/guards/role-guard";
import { BecomeInstructor } from './features/dashboard/student/become-instructor/become-instructor';
import { instructorGuard } from './core/guards/instructor-gaurd';
export const routes: Routes = [
  {
    path: '',
    component: PublicLayout,
    children: [
      {
        path: '',
        component: Home
      }
    ]
  },

  {
    path: 'auth',
    component: AuthLayout,
    children: [

      {
        path: 'login',
        component: Login
      },

      {
        path: 'register',
        component: Register
      },

      {
        path: 'forgot-password',
        component: ForgotPassword
      },

      {
        path: 'reset-password',
        component: ResetPassword
      }

    ]
  },

  {
    path: 'dashboard',
    component: DashboardLayout,
    canActivate: [authGuard],
    children: [

      {
        path: 'student',
        canActivate: [roleGuard],
        data: { role: 'USER' },
        children: [
          {
            path: '',
            component: StudentDashboard
          },
          {
            path: 'become-instructor',
            component: BecomeInstructor
          }
        ]
      },


      {
        path: 'instructor',
        component: InstructorDashboard,
        canActivate: [instructorGuard]
      },

      {
        path: 'admin',
        component: AdminDashboard,
        canActivate: [roleGuard],
        data: { role: 'ADMIN' }
      }

    ]
  },
  {
    path: '**',
    redirectTo: ''
  }
];
