import { NgClass } from '@angular/common';
import { Component, input } from '@angular/core';

export interface TrendItem {
  label: string;
  value: number;
  maxValue: number;
  color: string;
}

@Component({
  selector: 'app-trend-chart',
  imports: [NgClass],
  templateUrl: './trend-chart.html',
  styleUrl: './trend-chart.css',
})
export class TrendChart {
  title = input.required<string>();
  items = input.required<TrendItem[]>();
}
