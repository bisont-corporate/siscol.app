/*
  Project: siscol-app
  File Created: Monday, 07 April 2025 03:40:00 am
  Author: Johan Corrales | jecorrales@bisont.co
*/

// Angular Imports
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';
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
import { CustomersService } from '../../../../shared/services/customers.service';
import { GovernmentEntitiesService } from '../../../../shared/services/government-entities.service';

@Component({
  selector: 'app-government-entities-list',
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
  providers: [CustomersService, GovernmentEntitiesService],
  templateUrl: './government-entities-list.component.html',
  styleUrl: './government-entities-list.component.scss'
})
export class GovernmentEntitiesListComponent {
  // Arrays
  entities!: any[];
  governmentEntities!: any[];

  // Strings
  title: string = 'Loading...';

  // Booleans
  loading: boolean = true;


  constructor(
    private route: ActivatedRoute,
    private _customersService: CustomersService,
    private _governmentEntitiesService: GovernmentEntitiesService
  ) { }

  ngOnInit() {
    this._governmentEntitiesService.getGovernmentEntities().then((entities: any[]) => (this.governmentEntities = entities));
    this._customersService.getCustomersLarge().then((entities) => (this.entities = entities));
    this.route.paramMap.subscribe(params => {
      this.title = params.get('type') ?? 'Loading...';
    });

  }
}
