// Angular imports
import { Component, OnInit } from '@angular/core';
import { RouterOutlet } from '@angular/router';

// Components
import { ToolbarComponent } from '../../shared/components/app/toolbar/toolbar.component';
import { CopyrightComponent } from '../../shared/components/app/copyright/copyright.component';

@Component({
  selector: 'app-admin-layout',
  standalone: true,
  imports: [RouterOutlet, ToolbarComponent, CopyrightComponent],
  templateUrl: './admin-layout.component.html',
  styleUrl: './admin-layout.component.scss'
})
export class AdminLayoutComponent {

}
