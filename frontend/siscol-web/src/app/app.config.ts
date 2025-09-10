/*
  Project: siscol-app
  File Created: Sunday, 30 March 2025 10:00:00 am
  Author: Johan Corrales | jecorrales@bisont.co
*/

// Angular Imports
import { ApplicationConfig, provideZoneChangeDetection } from '@angular/core';
import { provideAnimations } from '@angular/platform-browser/animations';
import { PreloadAllModules, provideRouter, withPreloading } from '@angular/router';
import { CommonModule, HashLocationStrategy, LocationStrategy } from '@angular/common';

// Application Imports
import { routes } from './app.routes';

// PrimeNG Imports
import Aura from '@primeng/themes/aura';
import { providePrimeNG } from 'primeng/config';

export const appConfig: ApplicationConfig = {
  providers: [
    CommonModule,
    {
      provide: LocationStrategy,
      useClass: HashLocationStrategy,
    },
    provideRouter(
      routes,
      withPreloading(PreloadAllModules),
    ),
    provideZoneChangeDetection({ eventCoalescing: true }),
    provideAnimations(), provideAnimations(),
    providePrimeNG({
      theme: {
        preset: Aura,
        options: {
          prefix: 'p',
          darkModeSelector: 'light',
          cssLayer: false
        }
      }
    })
  ]
};
