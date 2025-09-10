// mobile-detection.service.ts
import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class MobileDetectionService {
  private isMobileDevice = new BehaviorSubject<boolean>(this.checkIfMobile());
  isMobile$ = this.isMobileDevice.asObservable();

  private checkIfMobile(): boolean {
    return /Mobi|Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
  }
}
