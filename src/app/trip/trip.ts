import { Component, EventEmitter, Input, Output } from '@angular/core';

@Component({
  selector: 'app-trip',
  imports: [],
  templateUrl: './trip.html',
  styleUrl: './trip.scss',
})
export class TripComponent {

  //  @Input() region: string | undefined;
  //  @Input() citiesList: string | undefined
  //  @Input() desc: string | undefined;
  @Input() trip: any | undefined;

   @Output() aaa = new EventEmitter<string>;

  gling() {
    this.aaa.emit(this.trip .region)
  }
}
