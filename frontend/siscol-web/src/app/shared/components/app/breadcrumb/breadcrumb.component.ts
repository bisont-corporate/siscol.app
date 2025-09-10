import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterModule } from '@angular/router';

// PrimeNG modules
import { Breadcrumb } from 'primeng/breadcrumb';

// Servicios
import { BreadcrumbService } from '../../../services/app/breadcrumb.service';
import { Observable } from 'rxjs';

@Component({
  selector: 'app-breadcrumb',
  standalone: true,
  imports: [
    RouterLink,
    RouterModule,
    CommonModule,
    Breadcrumb,
  ],
  providers: [BreadcrumbService],
  templateUrl: './breadcrumb.component.html',
  styleUrls: ['./breadcrumb.component.scss']
})
export class BreadcrumbComponent implements OnInit {
  // Se inicializa la propiedad en null para evitar el error de inicialización
  breadcrumbs$: Observable<any> | null = null;

  // Constructor, correctamente inyectando el servicio
  constructor(private _breadcrumbService: BreadcrumbService) { }

  ngOnInit(): void {
    // Aquí suscribimos al servicio para obtener los breadcrumbs
    this.breadcrumbs$ = this._breadcrumbService.breadcrumbs$;
  }
}
