import { Routes } from '@angular/router';

// Components
import { CompaniesComponent } from '../../pages/companies/companies.component';
import { CustomersComponent } from '../../pages/customers/customers.component';
import { CustomerFormComponent } from '../../pages/customers/form/customer-form/customer-form.component';
import { GovernmentEntitiesComponent } from '../../pages/government-entities/government-entities.component';
import { CompanyFormComponent } from '../../pages/companies/form/company-form/company-form.component';
import { GovernmentEntityDetailComponent } from '../../pages/government-entities/detail/government-entity-detail/government-entity-detail.component';
import { GovernmentEntitiesListComponent } from '../../pages/government-entities/list/government-entities-list/government-entities-list.component';
import { GovernmentEntityFormComponent } from '../../pages/government-entities/form/government-entity-form/government-entity-form.component';
import { MembershipsComponent } from '../../pages/memberships/memberships.component';
import { MembershipFormComponent } from '../../pages/memberships/form/membership-form/membership-form.component';
import { PaymentMethodsComponent } from '../../pages/payment-methods/payment-methods.component';
import { PaymentMethodFormComponent } from '../../pages/payment-methods/form/payment-method-form/payment-method-form.component';
import { PaymentRateFormComponent } from '../../pages/payment-rates/form/payment-rate-form/payment-rate-form.component';
import { PaymentRatesComponent } from '../../pages/payment-rates/payment-rates.component';
import { SettingsComponent } from '../../pages/settings/settings.component';
import { ProfileComponent } from '../../pages/profile/profile.component';
import { MenuComponent } from '../../pages/menu/menu.component';
import { AccountingExpensesComponent } from '../../pages/accounting/accounting-expenses/accounting-expenses.component';
import { AccountingIncomesComponent } from '../../pages/accounting/accounting-incomes/accounting-incomes.component';
import { IssuesComponent } from '../../pages/issues/issues.component';
import { IssueFormComponent } from '../../pages/issues/form/issue-form/issue-form.component';
import { PaymentGatewayComponent } from '../../pages/payment-gateway/payment-gateway.component';
import { SupportTicketsComponent } from '../../pages/support-tickets/support-tickets.component';
import { SupportTicketFormComponent } from '../../pages/support-tickets/form/support-ticket-form/support-ticket-form.component';
import { UsersComponent } from '../../pages/users/users.component';
import { UserFormComponent } from '../../pages/users/form/user-form/user-form.component';
import { ReportsComponent } from '../../pages/reports/reports.component';

export const AdminRoutes: Routes = [
  {
    path: '',
    data: { breadcrumb: 'Administrador' }, // <- para que "admin" aparezca
    children: [
      {
        path: '',
        redirectTo: 'menu',
        pathMatch: 'full'
      },
      {
        path: 'menu', data: { breadcrumb: 'Menú' }, component: MenuComponent
      }, {
        path: 'companies',
        data: { breadcrumb: 'Empresas' },
        children: [
          {
            path: '',
            redirectTo: 'list',
            pathMatch: 'full'
          },
          { path: 'list', component: CompaniesComponent, data: { breadcrumb: 'Listado' } },
          { path: 'create', component: CompanyFormComponent, data: { breadcrumb: 'Crear empresa' } },
          { path: 'edit/:companyId', component: CompanyFormComponent, data: { breadcrumb: 'Editar empresa' } },
        ]
      }, {
        path: 'customers',
        data: { breadcrumb: 'Clientes' },
        children: [
          {
            path: '',
            redirectTo: 'list',
            pathMatch: 'full'
          },
          { path: 'list', component: CustomersComponent, data: { breadcrumb: 'Listado' } },
          { path: 'create', component: CustomerFormComponent, data: { breadcrumb: 'Crear cliente' } },
          { path: 'edit/:customerId', component: CustomerFormComponent, data: { breadcrumb: 'Editar cliente' } },

        ]
      }, {
        path: 'government',
        data: { breadcrumb: 'Entidades' },
        children: [
          {
            path: '',
            redirectTo: 'entities',
            pathMatch: 'full'
          },
          {
            path: 'entities', component: GovernmentEntitiesComponent,
            data: { breadcrumb: 'Listado' },
          },
          { path: 'list/:type', component: GovernmentEntitiesListComponent, data: { breadcrumb: 'Listado' } },
          { path: 'create', component: GovernmentEntityFormComponent, data: { breadcrumb: 'Crear entidad' } },
          { path: 'edit/:entityId', component: GovernmentEntityFormComponent, data: { breadcrumb: 'Editar entidad' } }
        ]
      }, {
        path: 'memberships',
        data: { breadcrumb: 'Afiliaciones' },
        children: [
          {
            path: '',
            redirectTo: 'list',
            pathMatch: 'full'
          },
          { path: 'list', component: MembershipsComponent, data: { breadcrumb: 'Listado' } },
          { path: 'create', component: MembershipFormComponent, data: { breadcrumb: 'Crear afiliación' } },
          { path: 'edit/:membershipId', component: MembershipFormComponent, data: { breadcrumb: 'Editar afiliacion' } },
        ]
      }, {
        path: 'payment/methods',
        data: { breadcrumb: 'Métodos de pago' },
        children: [
          {
            path: '',
            redirectTo: 'list',
            pathMatch: 'full'
          },
          { path: 'list', component: PaymentMethodsComponent, data: { breadcrumb: 'Listado' } },
          { path: 'create', component: PaymentMethodFormComponent, data: { breadcrumb: 'Crear método de pago' } },
          { path: 'edit/:paymentMethodId', component: PaymentMethodFormComponent, data: { breadcrumb: 'Editar método de pago' } },
        ]
      }, {
        path: 'payment/rates',
        data: { breadcrumb: 'Tarifas de pago' },
        children: [
          {
            path: '',
            redirectTo: 'list',
            pathMatch: 'full'
          },
          { path: 'list', component: PaymentRatesComponent, data: { breadcrumb: 'Listado' } },
          { path: 'create', component: PaymentRateFormComponent, data: { breadcrumb: 'Crear tarifa de pago' } },
          { path: 'edit/:paymentMethodId', component: PaymentRateFormComponent, data: { breadcrumb: 'Editar tarifa de pago' } },
        ]
      }, {
        path: 'payment/gateway',
        data: { breadcrumb: 'Pasarela de pagos' },
        children: [
          {
            path: '',
            redirectTo: 'list',
            pathMatch: 'full'
          },
          { path: 'list', component: PaymentGatewayComponent, data: { breadcrumb: 'Pasarela de pagos' } },
        ]
      }, {
        path: 'accounting',
        data: { breadcrumb: 'Contabilidad' },
        children: [
          {
            path: '',
            redirectTo: 'expenses/list',
            pathMatch: 'full'
          },
          { path: 'expenses/list', component: AccountingExpensesComponent, data: { breadcrumb: 'Gastos' } },
          { path: 'incomes/list', component: AccountingIncomesComponent, data: { breadcrumb: 'Ingresos' } },
        ]
      }, {
        path: 'issues',
        data: { breadcrumb: 'Novedades' },
        children: [
          {
            path: '',
            redirectTo: 'list',
            pathMatch: 'full'
          },
          { path: 'list', component: IssuesComponent, data: { breadcrumb: 'Listado' } },
          { path: 'create', component: IssueFormComponent, data: { breadcrumb: 'Crear novedad' } },
          { path: 'edit/:paymentId', component: IssueFormComponent, data: { breadcrumb: 'Editar novedad' } },
        ]
      }, {
        path: 'support',
        data: { breadcrumb: 'Tickets' },
        children: [
          {
            path: '',
            redirectTo: 'tickets/list',
            pathMatch: 'full'
          },
          { path: 'tickets/list', component: SupportTicketsComponent, data: { breadcrumb: 'Listado' } },
          { path: 'create', component: SupportTicketFormComponent, data: { breadcrumb: 'Crear ticket' } },
          { path: 'edit/:paymentId', component: SupportTicketFormComponent, data: { breadcrumb: 'Editar ticket' } },
        ]
      }, {
        path: 'profile', data: { breadcrumb: 'Perfil' }, component: ProfileComponent
      }, {
        path: 'users',
        data: { breadcrumb: 'Usuarios' },
        children: [
          {
            path: '',
            redirectTo: 'list',
            pathMatch: 'full'
          },
          { path: 'list', component: UsersComponent, data: { breadcrumb: 'Listado' } },
          { path: 'create', component: UserFormComponent, data: { breadcrumb: 'Crear usuario' } },
          { path: 'edit/:paymentId', component: UserFormComponent, data: { breadcrumb: 'Editar ticket' } },
        ]
      }, {
        path: 'reports',
        data: { breadcrumb: 'Reportes' },
        children: [
          {
            path: '',
            redirectTo: 'list',
            pathMatch: 'full'
          },
          { path: 'list', component: ReportsComponent, data: { breadcrumb: 'Listado' } },
          //{ path: 'document/:type', component: UserFormComponent, data: { breadcrumb: 'Editar ticket' } },
        ]
      },
    ],
  }
];

