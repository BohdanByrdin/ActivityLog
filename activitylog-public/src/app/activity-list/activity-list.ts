import { Component, signal } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-activity-list',
  styleUrl: './activity-list.css',
  templateUrl: './activity-list.html',
})
export class ActivityList {
  // Define 'type' as a reactive Signal
  protected readonly type = signal('Running');
}
