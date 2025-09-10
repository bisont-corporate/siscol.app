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
import { ButtonModule } from 'primeng/button';
import { CardModule } from 'primeng/card';
import { DividerModule } from 'primeng/divider';
import { InputTextModule } from 'primeng/inputtext';
import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';
import { TooltipModule } from 'primeng/tooltip';
import { AvatarModule } from 'primeng/avatar';
import { AvatarGroupModule } from 'primeng/avatargroup';
import { RippleModule } from 'primeng/ripple';

// Components

// Services

@Component({
  selector: 'app-menu',
  standalone: true,
  imports: [
    // Angular modules
    CommonModule,
    RouterModule,
    // PrimeNG modules
    ButtonModule,
    CardModule,
    DividerModule,
    InputTextModule,
    IconFieldModule,
    InputIconModule,
    TooltipModule,
    AvatarModule,
    AvatarGroupModule,
    RippleModule,
    // Components
  ],
  templateUrl: './menu.component.html',
  styleUrl: './menu.component.scss'
})
export class MenuComponent {

  // Arrays
  options = [
    {
      label: 'Empresa',
      items: [
        {
          name: 'Clientes',
          description: 'Gestiona los clientes afiliados y sus planes contratados.',
          icon: 'pi pi-users',
          route: '../customers/list'
        },
        {
          name: 'Empresas',
          description: 'Administra las empresas afiliadas y sus detalles de contacto.',
          icon: 'pi pi-building',
          route: '../companies/list'
        },
        {
          name: 'Entidades',
          description: 'Gestiona las entidades gubernamentales vinculadas a la empresa.',
          icon: 'pi pi-building-columns',
          route: '../government/entities'
        },
      ]
    }, {
      label: 'Área comercial',
      items: [
        {
          name: 'Afiliaciones',
          description: 'Registra y gestiona las afiliaciones de nuevos clientes. ',
          icon: 'pi pi-address-book',
          route: '../memberships/list'
        },
        {
          name: 'Histórico de Afiliaciones',
          description: 'Consulta el historial de afiliaciones realizadas.',
          icon: 'pi pi-history',
          route: '../memberships/history/list'
        },
        {
          name: 'Gastos',
          description: 'Controla y categoriza los gastos operativos de la empresa.',
          icon: 'pi pi-wallet',
          route: '../accounting/expenses/list'
        },
        {
          name: 'Otros ingresos',
          description: 'Registra ingresos adicionales no relacionados con afiliaciones.',
          icon: 'pi pi-folder-plus',
          route: '../accounting/incomes/list'
        },
      ]
    },
    {
      label: 'Acciones de recaudo',
      items: [
        {
          name: 'Métodos de pago',
          description: 'Configura los medios disponibles para que los afiliados realicen sus pagos.',
          icon: 'pi pi-building-columns',
          route: '../payment/methods/list'
        },
        {
          name: 'Tarifas de pago',
          description: 'Define los valores a pagar según cada concepto o servicio asociado.',
          icon: 'pi pi-dollar',
          route: '../payment/rates/list'
        },
        {
          name: 'Pasarela de pagos',
          description: 'PayU Latam, integra y gestiona los pagos en línea de tus clientes.',
          icon: 'pi pi-paypal',
          route: '../payment/gateway/list'
        },
      ]
    },
    {
      label: 'Soporte',
      items: [
        {
          name: 'Novedades',
          description: 'Registra y gestiona las novedades reportadas en el proceso de negocio.',
          icon: 'pi pi-address-book',
          route: '../issues/list'
        }, {
          name: 'Tickets',
          description: 'Gestiona los tickets de soporte y seguimiento a clientes.',
          icon: 'pi pi-wallet',
          route: '../support/tickets/list'
        },
      ]
    },
    {
      label: 'Sistema',
      items: [
        {
          name: 'Perfil del usuario',
          description: 'Gestiona la información relacionada al perfil del usuario.',
          icon: 'pi pi-id-card',
          route: '../profile'
        },
        {
          name: 'Usuarios',
          description: 'Gestiona la información relacionada a los usuarios del sistema.',
          icon: 'pi pi-list',
          route: '../users/list'
        },
      ]
    },
    {
      label: 'Reportes',
      items: [
        {
          name: 'Clientes no pagos',
          description: 'Registra y gestiona las novedades reportadas en el proceso de negocio.',
          icon: 'pi pi-user-edit',
          route: '../reports'
        }, {
          name: 'Resumen contable',
          description: 'Reporte contable mensual de ingresos y egresos',
          icon: 'pi pi-receipt',
          route: '../reports'
        }, {
          name: 'Afiliaciones pendientes',
          description: 'Reporte de afiliaciones pendientes por aprobar o rechazar.',
          icon: 'pi pi-spinner-dotted',
          route: '../reports'
        }, {
          name: 'Términos y condiciones',
          description: 'Gestiona los términos y condiciones de usuarios pendientes por diligenciar.',
          icon: 'pi pi-file',
          route: '../reports'
        }, {
          name: 'Reporte general (mensualidad)',
          description: 'Reporte final del área contable para realizar pagos',
          icon: 'pi pi-clipboard',
          route: '../reports'
        },
      ]
    },
  ];

  // Boleans
  loading: boolean = true;

  constructor() { }

  ngOnInit() {
    //this._governmentEntitiesService.get().then((customers) => (this.customers = customers));
  }

}
