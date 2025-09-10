import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class GovernmentEntitiesService {

  entities = [
    {
      name: 'EPS',
      description: 'Entidades Promotoras de Salud',
      count: 3,
      icon: 'pi pi-heart',
      backgroundColor: '#ece9fc',
      textColor: '#2a1261',
      route: '../entities/list',
      type: 'eps'
    },
    {
      name: 'AFP',
      description: 'Administradoras de Fondos de Pensiones',
      count: 30,
      icon: 'pi pi-building-columns',
      backgroundColor: '#ece9fc',
      textColor: '#2a1261',
      route: '../entities/list',
      type: 'afp'
    },
    {
      name: 'CCF',
      description: 'Cajas de Compensación Familiar',
      count: 30,
      icon: 'pi pi-wallet',
      backgroundColor: '#ece9fc',
      textColor: '#2a1261',
      route: '../entities/list',
      type: 'ccf'
    }
  ];
  constructor() { }

  getData() {
    return this.entities;
  }

  getGovernmentEntities() {
    return Promise.resolve(this.getData().slice(0, 5));
  }

  /* getCustomers(params?: any) {
    return this.http.get<any>('https://www.primefaces.org/data/customers', { params: params }).toPromise();
  } */
};
