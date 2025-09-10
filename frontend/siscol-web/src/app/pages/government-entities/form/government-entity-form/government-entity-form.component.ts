/*
  Project: siscol-app
  File Created: Wednesday, 09 April 2025 14:02:00 pm
  Author: Johan Corrales | jecorrales@bisont.co
*/

// Angular Imports
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

// PrimeNG modules
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';;
import { DividerModule } from 'primeng/divider';
import { InputTextModule } from 'primeng/inputtext';
import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';
import { TooltipModule } from 'primeng/tooltip';
import { SelectModule } from 'primeng/select';
import { DatePickerModule } from 'primeng/datepicker';
import { ProgressSpinnerModule } from 'primeng/progressspinner';

// Components

// Services

@Component({
  selector: 'app-government-entity-create',
  standalone: true,
  imports: [
    // Angular modules
    CommonModule,
    // PrimeNG modules
    ButtonModule,
    CardModule,
    DividerModule,
    InputTextModule,
    IconFieldModule,
    InputIconModule,
    TooltipModule,
    SelectModule,
    DatePickerModule,
    ProgressSpinnerModule,
    // Components
  ],
  providers: [],
  templateUrl: './government-entity-form.component.html',
  styleUrl: './government-entity-form.component.scss'
})
export class GovernmentEntityFormComponent {
  // Arrays
  entityTypes = [
    { name: 'Aseguradora de Riesgos Laborales', abbreviation: 'ARL' },
    { name: 'Administradora de Fondos de Pensiones', abbreviation: 'AFP' },
    { name: 'Caja de Compensación Familiar', abbreviation: 'CCF' },
    { name: 'Entidades Promotoras de Salud', abbreviation: 'EPS' },
  ];

}
