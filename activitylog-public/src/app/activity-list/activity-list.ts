import { Component } from '@angular/core';
import { DatePipe } from '@angular/common';
import { DurationPipe } from '../duration-pipe';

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

@Component({
  imports: [DatePipe, DurationPipe],
  selector: 'app-activity-list',
  styleUrl: './activity-list.css',
  templateUrl: './activity-list.html',
})
export class ActivityList {
  // Mock data in the same shape the API returns (newest first).
  // Angular Lab 2 replaces this with an HTTP GET to the Express API.
  activities: Activity[] = [
    {
      _id: '6ade5e77c2506e88c7b16d04',
      type: 'Swimming',
      date: '2026-04-01T00:00:00.000Z',
      duration: 75,
      notes: '100 metres distance swim.'
    },
    {
      _id: '6ade5e77c2506e88c7b16d01',
      type: 'Running',
      date: '2026-03-31T00:00:00.000Z',
      duration: 45,
      notes: 'Morning 5K run in the park.'
    },
    {
      _id: '6ade5e77c2506e88c7b16d02',
      type: 'Gym',
      date: '2026-03-30T00:00:00.000Z',
      duration: 60,
      notes: 'Upper-body strength workout.'
    },
    {
      _id: '6ade5e77c2506e88c7b16d03',
      type: 'Cycling',
      date: '2026-03-29T00:00:00.000Z',
      duration: 90,
      notes: 'Evening ride along the river.'
    }
  ];
}
