import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { TripComponent } from './trip/trip';
import { Trip } from '../interface/trip';
import { Arr } from './arr/arr';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, TripComponent, Arr],
  templateUrl: './app.html',
  styleUrl: './app.scss'
})
export class App {
  city="tel-aviv"
  citiesList="ggg, ff, ddd";
   desc="טיול במרכז"


   tripList: Trip[] = [
    {
      region: 'ירושלים',
      cities: '"ddd, ddd',
      desc: 'fgdf'
    },
    {
      region: 'חיפה',
      cities: '"עכג, עכג',
      desc: 'גדכגדכ'
    }
   ]


   func(cc: string) {
    console.log("success " + cc)
   }
}
