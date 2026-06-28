import { Component, computed, inject } from '@angular/core';
import { CityState } from '../../../../core/state/city.state';
import { TldrBox } from '../../components/tldr-box/tldr-box';
import { MetricCard } from '../../components/metric-card/metric-card';
import { AlertStrip } from '../../components/alert-strip/alert-strip';
import { ModalState } from '../../../../core/state/modal.state';
import { RankingsSection } from '../../components/rankings-section/rankings-section';
import { MockDataService } from '../../../../core/services/mock-data.service';

@Component({
  selector: 'app-home-page',
  imports: [TldrBox, MetricCard, AlertStrip, RankingsSection],
  templateUrl: './home-page.html',
  styleUrl: './home-page.css',
})
export class HomePage {
  protected cityState = inject(CityState);
  protected modalState = inject(ModalState);
  protected mockDataService = inject(MockDataService);
  protected currentCity = this.cityState.currentCity;

  // Computed signals to sort cities for the rankings section
  protected cleanestCities = computed(() =>
    this.mockDataService
      .getAllCities()
      .sort((a, b) => a.air.value - b.air.value)
      .slice(0, 3),
  );

  protected mostPollutedCities = computed(() =>
    this.mockDataService
      .getAllCities()
      .sort((a, b) => b.air.value - a.air.value)
      .slice(0, 3),
  );
  openDashboard(metricType: string) {
    this.modalState.open();
  }
}
