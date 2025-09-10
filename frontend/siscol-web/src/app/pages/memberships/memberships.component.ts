/*
  Project: siscol-app
  File Created: Sunday, 13 April 2025 23:48:00 am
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
import { MenuModule } from 'primeng/menu';
import { TagModule } from 'primeng/tag';
// Components

// Services
import { MembershipsService } from '../../shared/services/memberships.service';

@Component({
  selector: 'app-memberships',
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
    MenuModule,
    TagModule,
    // Components
  ],
  providers: [MembershipsService],
  templateUrl: './memberships.component.html',
  styleUrl: './memberships.component.scss'
})
export class MembershipsComponent {

  memberships!: any[];
  items: any[] | undefined;
  loading: boolean = true;

  activityValues: number[] = [0, 100];

  constructor(
    private _membershipsService: MembershipsService) { }

  ngOnInit() {
    this._membershipsService.getMembershipsLarge().then((memberships) => (this.memberships = memberships));
    this.items = [
      {
        label: 'Opciones',
        items: [
          {
            label: 'Descargar listado',
            icon: 'pi pi-cloud-download',
            command: () => {

            }
          },
          {
            label: 'Filtros de búsqueda',
            icon: 'pi pi-filter',
            command: () => {

            }
          },
        ]
      }, {
        label: 'Acciones',
        class: 'text-danger',
        items: [{
          label: 'Eliminar',
          icon: 'pi pi-trash',
          command: () => {

          }
        },]
      }
    ];
  }
}
