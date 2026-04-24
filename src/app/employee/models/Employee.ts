import { Departement } from './Departement';
import { Level } from './Level';

export interface Employee {
  _id: string ;
  name: string;
  department: Departement;
  level: Level;
}
