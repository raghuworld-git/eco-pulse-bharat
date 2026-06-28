import { NgClass } from '@angular/common';
import { Component, input } from '@angular/core';

@Component({
  selector: 'app-rank-row',
  imports: [NgClass],
  templateUrl: './rank-row.html',
  styleUrl: './rank-row.css',
})
export class RankRow {
  rank = input.required<number>();
  cityName = input.required<string>();
  stateName = input.required<string>();
  aqiValue = input.required<number>();
  colorClass = input.required<string>(); // e.g., 'text-emerald-600'
}
