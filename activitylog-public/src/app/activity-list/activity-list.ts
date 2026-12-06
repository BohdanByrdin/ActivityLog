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
  activity: Activity = {
    _id: '6ade5e77c2506e88c7b16d01',
    type: 'Cycling',
    date: '2026-03-31T00:00:00.000Z', // the API returns ISO dates
    duration: 90,                    // minutes, as stored in MongoDB
    notes: 'Evening ride along the river.'
  };
}
