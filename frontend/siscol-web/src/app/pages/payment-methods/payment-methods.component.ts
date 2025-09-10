/*
  Project: siscol-app
  File Created: Monday, 14 April 2025 03:05:00 am
  Author: Johan Corrales | jecorrales@bisont.co
*/

// Angular Imports
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterModule } from '@angular/router';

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

@Component({
  selector: 'app-payment-methods',
  standalone: true,
  imports: [
    // Angular modules
    CommonModule,
    RouterModule,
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
    // Components
  ],
  templateUrl: './payment-methods.component.html',
  styleUrl: './payment-methods.component.scss'
})
export class PaymentMethodsComponent {

  // Arrays
  paymentMethods = [
    {
      code: 1,
      name: 'Cuenta #1',
      bank: 'Bancolombia',
      numberAccount: '85331591055'
    }, {
      code: 2,
      name: 'Cuenta #1',
      bank: 'Bancolombia',
      numberAccount: '85331591055'
    },
  ];

  // Boleans
  loading: boolean = true;

  constructor() { }

  ngOnInit() {
    //this._governmentEntitiesService.get().then((customers) => (this.customers = customers));

  }
}

