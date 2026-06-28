import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { ThemeToggle } from './components/theme-toggle/theme-toggle';
import { CitySelector } from './components/city-selector/city-selector';
import { ThemeState } from '../../core/state/theme.state';
import { CityState } from '../../core/state/city.state';
import { MockDataService } from '../../core/services/mock-data.service';


@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [ThemeToggle, CitySelector],
  templateUrl: './navbar.html',
})
export class Navbar {
  // Injecting global state and services
  protected themeState = inject(ThemeState);
  protected cityState = inject(CityState);
  protected mockDataService = inject(MockDataService);

  // Fetch the list of all available cities to pass to the dumb selector
  protected allCities = this.mockDataService.getAllCities();

  // Handle the event emitted by the CitySelector
  onCitySelected(cityId: string) {
    this.cityState.changeCity(cityId);
  }
}
