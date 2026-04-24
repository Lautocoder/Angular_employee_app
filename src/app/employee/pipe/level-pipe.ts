import { Pipe, PipeTransform } from '@angular/core';
import { Level } from '../models/Level';

const levelMap: Record<Level, string> = {
  'J': 'Junior',
  'S': 'Senior',
  'M': 'Manager'
};

@Pipe({
  name: 'level',
})
export class LevelPipe implements PipeTransform {
  transform(value: Level): string {
    return levelMap[value] || value ;
  }
}
