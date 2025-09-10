/*
  Project: siscol-app
  File Created: Saturday, 12 March 2025 05:03:00 am
  Author: Johan Corrales | jecorrales@bisont.co
*/

// Angular Imports
import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

// PrimeNG modules
import { FluidModule } from 'primeng/fluid';
import { ButtonModule } from 'primeng/button';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [
    // Angular modules
    CommonModule,
    // PrimeNG modules
    FluidModule,
    ButtonModule
    // Components
  ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent implements OnInit {
  lastUser: string | null = null;
  circles: any[] = [];

  constructor(private router: Router) { }

  ngOnInit(): void {
    localStorage.setItem('lastUser', 'Nathaly')
    this.lastUser = localStorage.getItem('lastUser');
    this.generateRandomCircles();
  }

  goToLogin() {
    this.router.navigate(['/auth/sign-in']);
  }

  generateRandomCircles() {
    this.circles = Array.from({ length: 20 }, () => ({
      size: Math.floor(Math.random() * 40) + 20, // entre 20 y 60 px
      top: Math.random() * 100,
      left: Math.random() * 100,
      duration: Math.random() * 2 + 1.5, // entre 1.5s y 3.5s (más rápido)
      delay: Math.random() * 1.5 // menos delay
    }));

  }

}
