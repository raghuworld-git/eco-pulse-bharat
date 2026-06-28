import { Component, input } from '@angular/core';

@Component({
  selector: 'app-tldr-box',
  imports: [],
  templateUrl: './tldr-box.html',
  styleUrl: './tldr-box.css',
})
export class TldrBox {
   summary = input.required<string>();
}
