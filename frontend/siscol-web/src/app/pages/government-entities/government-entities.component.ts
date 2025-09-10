/*
  Project: siscol-app
  File Created: Monday, 07 April 2025 12:37:00 am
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
import { CardModule } from 'primeng/card';;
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
  selector: 'app-government-entities',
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
  providers: [GovernmentEntitiesService],
  templateUrl: './government-entities.component.html',
  styleUrl: './government-entities.component.scss'
})
export class GovernmentEntitiesComponent {

  // Arrays
  entities = [
    {
      label: 'Entidades del estado',
      items: [
        {
          name: 'EPS',
          description: 'Entidades Promotoras de Salud',
          count: 3,
          icon: 'pi pi-heart',
          route: '../list',
          type: 'eps'
        },
        {
          name: 'AFP',
          description: 'Administradoras de Fondos de Pensiones',
          count: 30,
          icon: 'pi pi-building-columns',
          route: '../list',
          type: 'afp'
        },
        {
          name: 'CCF',
          description: 'Cajas de Compensación Familiar',
          count: 30,
          icon: 'pi pi-wallet',
          route: '../list',
          type: 'ccf'
        },
        {
          name: 'ARL',
          description: 'Aseguradoras de Riesgos Laborales',
          count: 19,
          icon: 'pi pi-shield',
          route: '../list',
          type: 'arl'
        }
      ]
    }
  ];

  // Boleans
  loading: boolean = true;

  constructor(
    private _governmentEntitiesService: GovernmentEntitiesService) { }

  ngOnInit() {
    //this._governmentEntitiesService.get().then((customers) => (this.customers = customers));

  }
}
