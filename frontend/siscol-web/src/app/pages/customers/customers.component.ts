/*
  Project: siscol-app
  File Created: Monday, 07 April 2025 12:37:00 am
  Author: Johan Corrales | jecorrales@bisont.co
*/

// Angular Imports
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

// PrimeNG modules
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { ChipModule } from 'primeng/chip'
import { CardModule } from 'primeng/card';;
import { DividerModule } from 'primeng/divider';
import { InputTextModule } from 'primeng/inputtext';
import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';
import { TooltipModule } from 'primeng/tooltip';

// Components

// Services
import { CustomersService } from '../../shared/services/customers.service';
import { DropdownModule } from 'primeng/dropdown';

@Component({
  selector: 'app-customers',
  standalone: true,
  imports: [
    // Angular modules
    CommonModule,
    RouterLink,
    // PrimeNG modules
    TableModule,
    ButtonModule,
    ChipModule,
    CardModule,
    DividerModule,
    InputTextModule,
    IconFieldModule,
    InputIconModule,
    TooltipModule,
    DropdownModule,
    // Components
  ],
  providers: [CustomersService],
  templateUrl: './customers.component.html',
  styleUrl: './customers.component.scss'
})
export class CustomersComponent {

  customers!: any[];
  loading: boolean = true;

  activityValues: number[] = [0, 100];

  constructor(
    private _customersService: CustomersService) { }

  ngOnInit() {
    this._customersService.getCustomersLarge().then((customers) => (this.customers = customers));

  }
}
