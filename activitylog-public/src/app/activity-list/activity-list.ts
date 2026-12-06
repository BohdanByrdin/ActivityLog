import { ChangeDetectorRef, Component, OnInit, inject } from '@angular/core';
import { DatePipe } from '@angular/common';
import { DurationPipe } from '../duration-pipe';
import { Activity, ActivityLogData } from '../activity-log-data';

@Component({
  imports: [DatePipe, DurationPipe],
  selector: 'app-activity-list',
  styleUrl: './activity-list.css',
  templateUrl: './activity-list.html',
})
export class ActivityList implements OnInit {
  private activityLogData = inject(ActivityLogData);
  private cdr = inject(ChangeDetectorRef);

  // Until login with Passport is added, the Dashboard shows the activities
  // of one test user. Put the _id of a user from your users collection here.
  private readonly userId = '6ade5e77c2506e88c7b16dbe';

  activities: Activity[] = [];
  loading = true;
  errorMessage = '';

  private async getActivities(): Promise<void> {
    try {
      this.activities = await this.activityLogData.getActivities(this.userId);
      console.log('Fetched activities:', this.activities);
    } catch (error) {
      console.error('Error fetching activities:', error);
      this.errorMessage = 'Could not load your activities. Please try again later.';
    } finally {
      this.loading = false;
      this.cdr.detectChanges(); // Force Angular to render the new data
    }
  }

  ngOnInit(): void {
    this.getActivities();
  }
}
