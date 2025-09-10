import { Injectable, HostListener } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class ScreenSizeService {
  private mobileWidth = 768; // Definir el ancho máximo para móviles
  private isMobileSubject = new BehaviorSubject<boolean>(window.innerWidth <= this.mobileWidth);
  isMobile$ = this.isMobileSubject.asObservable();

  constructor() {
    window.addEventListener('resize', () => {
      this.isMobileSubject.next(window.innerWidth <= this.mobileWidth);
    });
  }
}
