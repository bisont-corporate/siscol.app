import { Routes } from '@angular/router';

// Components
import { AuthLayoutComponent } from "../auth-layout/auth-layout.component"
import { SignInComponent } from "../../pages/auth/sign-in/sign-in.component"
import { PasswordRecoveryComponent } from "../../pages/auth/password-recovery/password-recovery.component"
//import { OtpComponent } from "../../pages/auth/otp/otp.component"

export const AuthRoutes: Routes = [
  {
    path: '',
    children: [
      { path: 'sign-in', component: SignInComponent, data: { breadcrumb: 'Iniciar sesión' } },
      { path: 'password/recovery', component: PasswordRecoveryComponent, data: { breadcrumb: 'Recuperar contraseña' } }
      //{ path: 'password/recovery/otp', component: PasswordRecoveryComponent, data: { breadcrumb: 'Recuperar contraseña' } }
    ]
  }
]
