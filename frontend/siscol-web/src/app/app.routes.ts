import { Routes } from '@angular/router';


// Layouts
import { AuthLayoutComponent } from './layouts/auth-layout/auth-layout.component';
import { AdminLayoutComponent } from './layouts/admin-layout/admin-layout.component';

// Components
import { HomeComponent } from './pages/home/home.component';

export const routes: Routes = [
  {
    path: 'home',
    component: HomeComponent
  }, {
    path: '',
    redirectTo: 'home',
    pathMatch: 'full'
  }, {
    path: 'auth',
    component: AuthLayoutComponent,
    children: [
      { path: '', redirectTo: '/auth/sign-in', pathMatch: 'full' },
      {
        path: '',
        loadChildren: () => import('./layouts/routes/auth.routes').then(m => m.AuthRoutes)
      },
    ]
  }, {
    path: 'admin',
    component: AdminLayoutComponent,
    children: [
      { path: '', redirectTo: '/admin/menu', pathMatch: 'full' },
      {
        path: '',
        loadChildren: () => import('./layouts/routes/admin.routes').then(m => m.AdminRoutes)
      },
    ]
  }
];
