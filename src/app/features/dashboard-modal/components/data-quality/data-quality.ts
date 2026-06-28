import { NgClass } from '@angular/common';
import { Component, input } from '@angular/core';
import { ConfidenceLevel } from '../../../../core/models/city.model';

@Component({
  selector: 'app-data-quality',
  imports: [NgClass],
  templateUrl: './data-quality.html',
  styleUrl: './data-quality.css',
})
export class DataQuality {
  confidence = input.required<ConfidenceLevel>();
  sourceInfo = input.required<string>();
}
