/*
  Project: siscol-app
  File Created: Monday, 04 April 2025 04:51:00 am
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
import { CompaniesService } from '../../../../shared/services/companies.service';

@Component({
  selector: 'app-company-form',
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
  providers: [CompaniesService],
  templateUrl: './company-form.component.html',
  styleUrl: './company-form.component.scss'
})
export class CompanyFormComponent {
  // Arrays
  personTypes = [
    { name: '', value: 'PN' },
    { name: 'Persona jurídica', value: 'PJ' }
  ];
  companyTypes = [
    { name: "Sociedad por Acciones Simplificadas", abbreviation: "SAS" },
    { name: "Sociedad de Responsabilidad Limitada", abbreviation: "LTDA" },
    { name: "Sociedad Colectiva", abbreviation: "S. Colectiva" },
    { name: "Sociedad en Comandita Simple", abbreviation: "S. en C." },
    { name: "Sociedad Anónima", abbreviation: "S.A." },
    { name: "Sociedad en Comandita por Acciones", abbreviation: "S.C.A." },
    { name: "Empresa Unipersonal", abbreviation: "E.U." },
    { name: "Empresa Asociativa de Trabajo", abbreviation: "E.A.T." }
  ];

  // Booleans
  loading: boolean = true;

}
