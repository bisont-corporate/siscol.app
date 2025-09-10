/*
  Project: siscol-app
  File Created: Monday, 04 August 2025 04:56:00 am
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
import { CustomersService } from '../../../../shared/services/customers.service';

@Component({
  selector: 'app-customer-form',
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
  providers: [CustomersService],
  templateUrl: './customer-form.component.html',
  styleUrl: './customer-form.component.scss'
})
export class CustomerFormComponent {
  // Arrays
  tipoDocumentos = [
    { label: 'Cédula de Ciudadanía', value: 'CC' },
    { label: 'Cédula de Extranjería', value: 'CE' },
    { label: 'Pasaporte', value: 'PA' },
    { label: 'Otro', value: 'OTRO' }
  ];
  // AFPs (Administradoras de Fondos de Pensiones)
  afp = [
    { label: 'Porvenir', value: 'porvenir' },
    { label: 'Colfondos', value: 'colfondos' },
    { label: 'Protección', value: 'proteccion' },
    { label: 'Skandia', value: 'skandia' }
  ];

  // ARLs (Administradoras de Riesgos Laborales)
  arl = [
    { label: 'ARL SURA', value: 'sura' },
    { label: 'Colpatria', value: 'colpatria' },
    { label: 'Bolívar', value: 'bolivar' },
    { label: 'Positiva', value: 'positiva' }
  ];

  // Cajas de Compensación Familiar (CCF)
  ccf = [
    { label: 'Compensar', value: 'compensar' },
    { label: 'Cafam', value: 'cafam' },
    { label: 'Colsubsidio', value: 'colsubsidio' },
    { label: 'Comfandi', value: 'comfandi' }
  ];

  // EPSs (Entidades Promotoras de Salud)
  eps = [
    { label: 'Nueva EPS', value: 'nueva_eps' },
    { label: 'Sanitas', value: 'sanitas' },
    { label: 'Sura EPS', value: 'sura_eps' },
    { label: 'Coomeva', value: 'coomeva' }
  ];

  // Booleans
  loading: boolean = true;

}
