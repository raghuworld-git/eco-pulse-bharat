import { NgClass, NgStyle } from '@angular/common';
import { Component, computed, inject } from '@angular/core';
import { TrendChart, TrendItem } from '../../components/trend-chart/trend-chart';
import { ForecastItem, ForecastList } from '../../components/forecast-list/forecast-list';
import { DataQuality } from '../../components/data-quality/data-quality';
import { ModalState } from '../../../../core/state/modal.state';
import { CityState } from '../../../../core/state/city.state';

@Component({
  selector: 'app-dashboard-modal',
  imports: [NgClass, NgStyle, TrendChart, ForecastList, DataQuality],
  templateUrl: './dashboard-modal.html',
  styleUrl: './dashboard-modal.css',
})
export class DashboardModal {
  protected modalState = inject(ModalState);
  protected cityState = inject(CityState);
  protected city = this.cityState.currentCity;

  isOpen = this.modalState.isOpen;

  // Computed trend data for Air
  airTrends = computed<TrendItem[]>(() => {
    const t = this.city().trends.air;
    return [
      { label: 'Yesterday', value: t.yesterday, maxValue: 300, color: 'bg-yellow-500' },
      { label: 'Last Week', value: t.lastWeek, maxValue: 300, color: 'bg-yellow-500' },
      { label: 'Tomorrow', value: t.tomorrow, maxValue: 300, color: 'bg-emerald-500' },
    ];
  });

  // Computed trend data for Water
  waterTrends = computed<TrendItem[]>(() => {
    const t = this.city().trends.water;
    return [
      { label: 'Last Month', value: t.lastMonth, maxValue: 100, color: 'bg-blue-500' },
      { label: 'Last Year', value: t.lastYear, maxValue: 100, color: 'bg-blue-500' },
      { label: 'Forecast', value: t.forecast, maxValue: 100, color: 'bg-blue-500' },
    ];
  });

  // Computed weather forecast
  weatherForecasts = computed<ForecastItem[]>(() => {
    const f = this.city().trends.weather;
    const getStatus = (day: string) =>
      day.includes('Red')
        ? 'border-red-200 bg-red-50 text-red-600'
        : day.includes('Orange')
          ? 'border-orange-200 bg-orange-50 text-orange-600'
          : 'border-yellow-200 bg-yellow-50 text-yellow-600';
    return [
      { day: 'Today', label: f.today, statusColor: getStatus(f.today) },
      { day: 'Tomorrow', label: f.tomorrow, statusColor: getStatus(f.tomorrow) },
      { day: 'Day After', label: f.dayAfter, statusColor: getStatus(f.dayAfter) },
    ];
  });

  // Computed UV hourly
  uvForecasts = computed<ForecastItem[]>(() => {
    const u = this.city().trends.uv;
    return [
      { day: '9 AM', label: String(u['9am']), statusColor: 'border-none bg-primary-bg/50' },
      { day: '12 PM', label: String(u['12pm']), statusColor: 'border-none bg-primary-bg/50' },
      { day: '3 PM', label: String(u['3pm']), statusColor: 'border-none bg-primary-bg/50' },
    ];
  });

  closeOnBackdrop(event: MouseEvent) {
    if ((event.target as HTMLElement).classList.contains('modal-backdrop')) {
      this.modalState.close();
    }
  }
}
