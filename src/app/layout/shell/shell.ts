// src/app/layout/shell/shell.component.ts
import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from '../navbar/navbar';
import { Footer } from '../footer/footer/footer';
import { DashboardModal } from '../../features/dashboard-modal/pages/dashboard-modal/dashboard-modal';

@Component({
  selector: 'app-shell',
  templateUrl: './shell.html',
  standalone: true,
  imports: [RouterOutlet, Navbar, Footer,DashboardModal],
})
export class ShellComponent {}
