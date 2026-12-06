import { Service, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { firstValueFrom } from 'rxjs';

/* One activity - same fields as the Activity sub-schema in
   app_api/models/users.js and as one item returned by
   GET /api/users/:userid/activities */
export class Activity {
  _id!: string;
  type!: string;
  date!: string;
  duration!: number;
  notes!: string;
}

@Service()
export class ActivityLogData {
  private http = inject(HttpClient);

  // In development Angular runs on port 4200 and calls the Express API on 3000.
  // When the build is served by Express itself, the API is on the same server.
  private apiBaseUrl =
    window.location.port === '4200' ? 'http://localhost:3000/api' : '/api';

  // Public method returning a Promise of the user's activities (newest first)
  public async getActivities(userId: string): Promise<Activity[]> {
    const url = `${this.apiBaseUrl}/users/${userId}/activities`;
    return firstValueFrom(this.http.get<Activity[]>(url));
  }
}
