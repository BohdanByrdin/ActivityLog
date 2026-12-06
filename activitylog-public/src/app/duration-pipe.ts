import { Pipe, PipeTransform } from '@angular/core';

/* Formats a duration in minutes (as stored by the API) for display:
   45 -> "45 mins", 60 -> "1h", 90 -> "1h 30m" */
@Pipe({
  name: 'duration',
})
export class DurationPipe implements PipeTransform {
  transform(minutes: number | null | undefined): string {
    const _isNumeric = function (n: unknown): boolean {
      return !isNaN(parseFloat(n as string)) && isFinite(Number(n));
    };

    if (minutes != null && _isNumeric(minutes)) {
      const total = Math.round(minutes);
      if (total < 60) {
        return `${total} mins`;
      }
      const hours = Math.floor(total / 60);
      const rest = total % 60;
      return rest > 0 ? `${hours}h ${rest}m` : `${hours}h`;
    } else {
      return '?';
    }
  }
}
