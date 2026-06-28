import { Component, input } from '@angular/core';
import { RankRow } from '../rank-row/rank-row';
import { CityData } from '../../../../core/models/city.model';

@Component({
  selector: 'app-rankings-section',
  imports: [RankRow],
  templateUrl: './rankings-section.html',
  styleUrl: './rankings-section.css',
})
export class RankingsSection {
  cleanestCities = input.required<CityData[]>();
  mostPollutedCities = input.required<CityData[]>();
}
