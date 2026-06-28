import { NgClass } from '@angular/common';
import { Component, computed, ElementRef, HostListener, inject, input, output, signal } from '@angular/core';
import { CityData } from '../../../../core/models/city.model';

@Component({
  selector: 'app-city-selector',
  imports: [NgClass],
  templateUrl: './city-selector.html',
  styleUrl: './city-selector.css',
})
export class CitySelector {
  private elementRef = inject(ElementRef);

  // Inputs from the "Smart" Navbar
  currentCityName = input.required<string>();
  cities = input.required<CityData[]>();

  // Output to the "Smart" Navbar
  citySelected = output<string>();

  // Local UI State (Dumb components can have local UI state!)
  isOpen = signal(false);
  searchQuery = signal('');

  // Computed signal to filter the dropdown list based on search
  filteredCities = computed(() => {
    const query = this.searchQuery().toLowerCase();
    if (!query) return this.cities();
    return this.cities().filter((c) => c.name.toLowerCase().includes(query));
  });

  toggleDropdown() {
    this.isOpen.update((val) => !val);
    if (this.isOpen()) {
      this.searchQuery.set(''); // Clear search when opening
    }
  }

  closeDropdown() {
    this.isOpen.set(false);
  }

  selectCity(cityId: string) {
    this.citySelected.emit(cityId);
    this.closeDropdown();
  }

  // Close dropdown if the user clicks anywhere outside this component
  @HostListener('document:click', ['$event'])
  onDocumentClick(event: MouseEvent) {
    if (!this.elementRef.nativeElement.contains(event.target)) {
      this.closeDropdown();
    }
  }
}
