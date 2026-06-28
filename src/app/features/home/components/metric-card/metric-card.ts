import { Component, input, output } from '@angular/core';
import { CommonModule } from '@angular/common';

import { MetricData } from '../../../../core/models/city.model';

@Component({
  selector: 'app-metric-card',
  imports: [CommonModule],
  templateUrl: './metric-card.html',
  styleUrl: './metric-card.css',
})
export class MetricCard {
  title = input.required<string>();
  icon = input.required<string>();
  metric = input.required<MetricData>();

  // Modern Angular 22 Signal Outputs
  cardClicked = output<void>();
}
