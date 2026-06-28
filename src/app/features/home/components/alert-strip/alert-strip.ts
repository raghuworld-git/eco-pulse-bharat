import { Component, input } from '@angular/core';
import { CommonModule } from '@angular/common';

import { CityAlert } from '../../../../core/models/city.model';

@Component({
  selector: 'app-alert-strip',
  imports: [CommonModule],
  templateUrl: './alert-strip.html',
  styleUrl: './alert-strip.css',
})
export class AlertStrip {
  alert = input.required<CityAlert>();
}
