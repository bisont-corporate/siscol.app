/*
  Project: siscol-app
  File Created: Thursday, 15 April 2025 12:53:00 am
  Author: Johan Corrales | jecorrales@bisont.co
*/

// Angular Imports
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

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
import { InputGroupModule } from 'primeng/inputgroup';
import { InputGroupAddonModule } from 'primeng/inputgroupaddon';
import { CheckboxModule } from 'primeng/checkbox';
import { TextareaModule } from 'primeng/textarea';
import { TagModule } from 'primeng/tag';

// Components

// Services

@Component({
  selector: 'app-membership-form',
  standalone: true,
  imports: [
    // Angular modules
    CommonModule,
    RouterLink,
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
    InputGroupModule,
    InputGroupAddonModule,
    CheckboxModule,
    TextareaModule,
    TagModule,
    // Components
    // Components
  ],
  templateUrl: './membership-form.component.html',
  styleUrl: './membership-form.component.scss'
})
export class MembershipFormComponent {
  // Arrays
  entityTypes = [
    { name: 'Aseguradora de Riesgos Laborales', abbreviation: 'ARL' },
    { name: 'Administradora de Fondos de Pensiones', abbreviation: 'AFP' },
    { name: 'Caja de Compensación Familiar', abbreviation: 'CCF' },
    { name: 'Entidades Promotoras de Salud', abbreviation: 'EPS' },
  ];

}
