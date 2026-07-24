import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AuthenticationResponse } from './auth.service';
import { BecomeInstructorRequest } from '../features/dashboard/student/become-instructor/become-instructor-request';
@Injectable({
  providedIn: 'root'
})
export class InstructorService {

  private readonly http = inject(HttpClient);

  private readonly API = 'http://localhost:8080/api/v1/instructor';

  becomeInstructor(
    request: BecomeInstructorRequest
  ): Observable<AuthenticationResponse> {

    return this.http.post<AuthenticationResponse>(
      `${this.API}/become`,
      request
    );

  }

}