import { signal, computed, Injectable, effect, inject } from '@angular/core';
import { CityData } from '../models/city.model';
import { MockDataService } from '../services/mock-data.service';

@Injectable({ providedIn: 'root' })
export class CityState {
  private mockDataService = inject(MockDataService);
  private cityIdSignal = signal<string>(this.getInitialCity());
  
  // Computed signal automatically updates when cityIdSignal changes
  currentCity = computed<CityData>(() => {
    return this.mockDataService.getCityById(this.cityIdSignal());
  });

  constructor() {
    effect(() => {
      localStorage.setItem('currentCity', this.cityIdSignal());
    });
  }

  changeCity(cityId: string) {
    this.cityIdSignal.set(cityId);
  }

  private getInitialCity(): string {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('currentCity') || 'bengaluru';
    }
    return 'bengaluru';
  }
}