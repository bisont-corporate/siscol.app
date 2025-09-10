/*
  Project: siscol-app
  File Created: Sunday, 30 March 2025 10:00:00 am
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
import { CompaniesService } from '../../shared/services/companies.service';
import { CustomersService } from '../../shared/services/customers.service';

// Interfaces
import { CompanyInterface } from '../../shared/interfaces/companies.interface';
interface Column {
  field: string;
  header: string;
}

@Component({
  selector: 'app-companies',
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
    TooltipModule
    // Components
  ],
  providers: [CompaniesService, CustomersService],
  templateUrl: './companies.component.html',
  styleUrl: './companies.component.scss'
})
export class CompaniesComponent {
  companies!: CompanyInterface[]; customers!: any[];

  representatives!: any[];

  statuses!: any[];

  loading: boolean = true;

  activityValues: number[] = [0, 100];

  cols!: Column[];

  constructor(
    private _companiesService: CompaniesService,
    private _customerService: CustomersService) { }

  ngOnInit() {
    this._companiesService.getCompaniesMini().then((data) => {
      this.companies = data;
    });

    this._customerService.getCustomersLarge().then((customers) => (this.customers = customers));

    this.cols = [
      { field: 'code', header: 'Código' },
      { field: 'name', header: 'Nombre' },
      { field: 'category', header: 'NIT' },
      { field: 'quantity', header: 'Fecha' }
    ];
  }
}
