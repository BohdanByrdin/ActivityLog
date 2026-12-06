import { bootstrapApplication } from '@angular/platform-browser';
import { appConfig } from './app/app.config';
import { ActivityList } from './app/activity-list/activity-list';

bootstrapApplication(ActivityList, appConfig)
  .catch((err) => console.error(err));
