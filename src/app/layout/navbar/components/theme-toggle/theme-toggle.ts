import { Component, input, output } from '@angular/core';

@Component({
  selector: 'app-theme-toggle',
  imports: [],
  templateUrl: './theme-toggle.html',
  styleUrl: './theme-toggle.css',
})
export class ThemeToggle {
   // Accepts the current theme state from the parent
  isDark = input.required<boolean>();
  
  // Emits an event when the user clicks the button
  toggleTheme = output<void>();
}
