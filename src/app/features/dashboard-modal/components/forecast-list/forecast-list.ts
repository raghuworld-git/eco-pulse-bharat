import { NgClass } from '@angular/common';
import { Component, input } from '@angular/core';

export interface ForecastItem {
  day: string;
  label: string;
  statusColor: string;
}

@Component({
  selector: 'app-forecast-list',
  imports: [NgClass],
  templateUrl: './forecast-list.html',
  styleUrl: './forecast-list.css',
})
export class ForecastList {
  title = input.required<string>();
  items = input.required<ForecastItem[]>();
}
