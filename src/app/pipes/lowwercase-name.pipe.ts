import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'lowercaseName',
  standalone: true,
})
export class LowerCasePipe implements PipeTransform {
  transform(value: string): string {
    if (!value) return value;
    return value.toLowerCase();
  }
}
