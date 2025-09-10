import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, NavigationEnd, Router } from '@angular/router';
import { BehaviorSubject, filter } from 'rxjs';

// Interfaz personalizada para el breadcrumb
interface CustomBreadcrumb {
  label: string;
  url: string;
}

@Injectable({
  providedIn: 'root'
})
export class BreadcrumbService {
  private readonly _breadcrumbs$ = new BehaviorSubject<CustomBreadcrumb[]>([]);
  breadcrumbs$ = this._breadcrumbs$.asObservable();

  constructor(private router: Router) {
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd)
    ).subscribe(() => {
      const root = this.router.routerState.snapshot.root;
      const breadcrumbs: CustomBreadcrumb[] = [];
      this.addBreadcrumb(root, '', breadcrumbs); // Construir el breadcrumb
      this._breadcrumbs$.next(breadcrumbs); // Emitir los breadcrumbs completos
    });
  }

  // Método recursivo para construir el breadcrumb con la URL completa
  private addBreadcrumb(route: ActivatedRouteSnapshot, parentUrl: string, breadcrumbs: CustomBreadcrumb[]) {
    if (route) {
      const currentPath = route.url.map(u => u.path).join('/');
      const routeUrl = parentUrl + (currentPath ? `/${currentPath}` : '');
      const type = route.params?.['type'];


      if (route.data && route.data['breadcrumb']) {
        let label = route.data['breadcrumb'];

        if (type) {
          label = this.getTypeLabel(type);
        }

        breadcrumbs.push({
          label,
          url: '#' + routeUrl
        });
      }

      if (route.firstChild) {
        this.addBreadcrumb(route.firstChild, routeUrl, breadcrumbs);
      }
    }
  }

  private getTypeLabel(type: string): string {
    const map: { [key: string]: string } = {
      afp: 'Listado de AFP',
      eps: 'Listado de EPS',
      ccf: 'Listado de CCF',
      arl: 'Listado de ARL',
      // Agrega más según necesites
    };

    return `${type.toUpperCase()}'s` || map[type];
  }

}
