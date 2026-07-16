import { inject, Injectable } from '@angular/core';
import { HttpClient } from "@angular/common/http";
import { Observable } from "rxjs";
import { Inject } from "@angular/core";

export interface RegisterRequest {
          firstName: string;
          lastName: string;
          email: string;
          password: string;
          role: 'ADMIN' | 'INSTRUCTOR' | 'STUDENT';
}

export interface LoginRequest {
          email: string;
          password: string;
}

export interface AuthenticationResponse {
          token: string;
          type: string;
          userid: number;
          firstName: string;
          lastName: string;
          email: string;
          role: string;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
          private http = inject(HttpClient);

          private readonly API = 'http://localhost:8080/api/v1/auth';

          register(payload: RegisterRequest): Observable<void> {
                    return this.http.post<void>(`${this.API}/register`, payload);
          }

          login(payload: LoginRequest): Observable<AuthenticationResponse> {
                    return this.http.post<AuthenticationResponse>(`${this.API}/login`, payload);
          }

          saveToken(token: string): void {
                    localStorage.setItem('token', token);
          }

          getToken(): string | null {
                    return localStorage.getItem('token');
          }

          isLoggedIn(): boolean {
                    return !!this.getToken();
          }

          saveRole(role: string): void {
                    localStorage.setItem('role', role);
          }

          getRole(): string | null {
                    return localStorage.getItem('role');
          }

          logout(): void {
                    localStorage.removeItem('token');
                    localStorage.removeItem('role');
          }
}