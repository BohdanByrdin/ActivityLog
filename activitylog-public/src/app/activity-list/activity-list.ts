import { ChangeDetectorRef, Component, ElementRef, OnInit, inject } from '@angular/core';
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
  private host = inject(ElementRef);

  // On the Express Dashboard the logged-in user's id comes from the
  // data-user-id attribute set in dashboard.pug. When the component runs on
  // its own (ng serve on port 4200) there is no login, so a test user is used.
  private readonly devUserId = '6ade5e77c2506e88c7b16dbe';

  activities: Activity[] = [];
  loading = true;
  errorMessage = '';

  private async getActivities(): Promise<void> {
    try {
      const userId = this.host.nativeElement.getAttribute('data-user-id') || this.devUserId;
      this.activities = await this.activityLogData.getActivities(userId);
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
