

// Angular Imports
import { Component, HostListener, OnInit } from '@angular/core';
import { Router, RouterModule, RouterLink, NavigationEnd } from '@angular/router';
import { CommonModule } from '@angular/common';

// PrimeNG modules
import { Menu } from 'primeng/menu';
import { MenuItem } from 'primeng/api';
import { ButtonModule } from 'primeng/button';

// Components
import { BreadcrumbComponent } from '../breadcrumb/breadcrumb.component';

// Services
import { ScreenSizeService } from '../../../services/app/screen-size.service';
import { MobileDetectionService } from '../../../services/app/mobile-detection.service';
import { filter } from 'rxjs';



@Component({
  selector: 'app-toolbar',
  standalone: true,
  imports: [
    // Angular modules
    RouterLink,
    RouterModule,
    CommonModule,
    // PrimeNG modules
    Menu,
    ButtonModule,
    // Components
    BreadcrumbComponent
  ],
  templateUrl: './toolbar.component.html',
  styleUrl: './toolbar.component.scss'
})
export class ToolbarComponent implements OnInit {
  isMobile: boolean = false;
  isMenuOpen: boolean = false;
  items: MenuItem[] = [];

  // Enlaces principales del navbar
  navLinks: { label: string; icon: string; route: string }[] = [];
  currentRoute: string = '';

  constructor(private router: Router) { }

  ngOnInit(): void {
    this.updateDeviceType();
    this.initMenuItems();
    this.initNavLinks();

    this.router.events
      .pipe(filter(event => event instanceof NavigationEnd))
      .subscribe((event: NavigationEnd) => {
        this.currentRoute = event.urlAfterRedirects;
        console.log({ currentRoutesss: this.currentRoute });

      });
  }

  @HostListener('window:resize')
  onResize(): void {
    this.updateDeviceType();
  }

  toggleMenu(): void {
    this.isMenuOpen = !this.isMenuOpen;
  }

  private updateDeviceType(): void {
    this.isMobile = window.innerWidth < 640;
    if (!this.isMobile) {
      this.isMenuOpen = false;
    }
  }

  private initMenuItems(): void {
    this.items = [
      {
        label: 'jecorrales@bisont.co',
        items: [{
          label: 'Perfil',
          icon: 'pi pi-user',
          route: './profile',
        },
        {
          label: 'Configuración',
          icon: 'pi pi-cog',
          route: './settings'
        },

        {
          label: 'Cerrar sesión',
          icon: 'pi pi-sign-out',
          command: () => this.logout(),
        },]
      }
    ];
  }

  private initNavLinks(): void {
    this.navLinks = [
      { label: 'Menú', icon: 'pi pi-users', route: '/admin/menu' },
      /*  { label: 'Clientes', icon: 'pi pi-users', route: '/admin/customers' },
       { label: 'Empresas', icon: 'pi pi-briefcase', route: '/admin/companies' },
       { label: 'Entidades', icon: 'pi pi-building', route: '/admin/government' },
       { label: 'Afiliaciones', icon: 'pi pi-file-check', route: '/admin/memberships' }, */
      // Puedes agregar más elementos aquí fácilmente
    ];
  }

  public logout(): void {
    console.log('Cerrando sesión...');
    // lógica de logout real aquí
  }
}
