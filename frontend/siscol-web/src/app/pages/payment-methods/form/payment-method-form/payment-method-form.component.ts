/*
  Project: siscol-app
  File Created: Wednesday, 14 August 2025 05:23:00 am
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
  selector: 'app-payment-method-form',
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
  templateUrl: './payment-method-form.component.html',
  styleUrl: './payment-method-form.component.scss'
})
export class PaymentMethodFormComponent {
  // Arrays
  entityTypes = [
    { name: 'Aseguradora de Riesgos Laborales', abbreviation: 'ARL' },
    { name: 'Administradora de Fondos de Pensiones', abbreviation: 'AFP' },
    { name: 'Caja de Compensación Familiar', abbreviation: 'CCF' },
    { name: 'Entidades Promotoras de Salud', abbreviation: 'EPS' },
  ];

}
