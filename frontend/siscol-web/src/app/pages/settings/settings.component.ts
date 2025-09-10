/*
  Project: siscol-app
  File Created: Monday, 14 April 2025 02:19:00 am
  Author: Johan Corrales | jecorrales@bisont.co
*/

// Angular Imports
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

// PrimeNG modules
import { TableModule } from 'primeng/table';
import { ButtonModule } from 'primeng/button';
import { ChipModule } from 'primeng/chip'
import { CardModule } from 'primeng/card';
import { DividerModule } from 'primeng/divider';
import { InputTextModule } from 'primeng/inputtext';
import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';
import { TooltipModule } from 'primeng/tooltip';
import { PanelModule } from 'primeng/panel';
import { AvatarModule } from 'primeng/avatar';
import { AvatarGroupModule } from 'primeng/avatargroup';
import { RippleModule } from 'primeng/ripple';

// Components

// Services
import {
  GovernmentEntitiesService
} from '../../shared/services/government-entities.service';
// Interfaces
import { CompanyInterface } from '../../shared/interfaces/companies.interface';


@Component({
  selector: 'app-settings',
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
    PanelModule,
    AvatarModule,
    AvatarGroupModule,
    RippleModule,
    // Components
  ],
  templateUrl: './settings.component.html',
  styleUrl: './settings.component.scss'
})
export class SettingsComponent {

  // Arrays
  options = [
    {
      label: 'Acciones de recaudo',
      items: [
        {
          name: 'Métodos de pago',
          description: 'Configura los medios disponibles para que los afiliados realicen sus pagos.',
          icon: 'pi pi-building-columns',
          route: '../payment/methods'
        },
        {
          name: 'Tarifas de pago',
          description: 'Define los valores a pagar según cada concepto o servicio asociado.',
          icon: 'pi pi-dollar',
          route: '../payment/rates'
        },
        {
          name: 'Otros ingresos',
          description: 'Define ingresos adicionales por otros conceptos',
          icon: 'pi pi-cart-plus',
          route: '../payment/rates'
        },
        {
          name: 'Gastos',
          description: 'Define gastos imprevistos e indica su concepto',
          icon: 'pi pi-cart-minus',
          route: '../payment/rates'
        }
      ]
    }, {
      label: 'Reportes',
      items: [
        {
          name: 'Clientes no pagos',
          description: 'Lista de afiliados con pagos pendientes del periodo actual.',
          icon: 'pi pi-address-book',
          route: '../payment/methods'
        },
        {
          name: 'Resumen contable',
          description: 'Reporte financiero mensual con ingresos y egresos totales.',
          icon: 'pi pi-chart-line',
          route: '../payment/methods'
        },
        {
          name: 'Afiliaciones pendientes',
          description: 'Listado de registros sin completar el proceso de afiliación.',
          icon: 'pi pi-calendar-clock',
          route: '../payment/methods'
        },
        {
          name: 'Reporte final',
          description: 'Consolidado de pagos, afiliaciones y saldos del periodo.',
          icon: 'pi pi-money-bill',
          route: '../payment/methods'
        }
      ]
    }
  ];

  // Boleans
  loading: boolean = true;

  constructor() { }

  ngOnInit() {
    //this._governmentEntitiesService.get().then((customers) => (this.customers = customers));

  }
}
