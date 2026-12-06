import { Component } from '@angular/core';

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
  imports: [],
  selector: 'app-activity-list',
  styleUrl: './activity-list.css',
  templateUrl: './activity-list.html',
})
export class ActivityList {
  activity: Activity = {
    _id: '6ade5e77c2506e88c7b16d01',
    type: 'Running',
    date: '2026-03-31',
    duration: 45,
    notes: 'Morning 5K run in the park.'
  };
}
