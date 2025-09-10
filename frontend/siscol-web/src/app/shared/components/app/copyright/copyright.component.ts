import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-copyright',
  standalone: true,
  imports: [],
  templateUrl: './copyright.component.html',
  styleUrl: './copyright.component.scss'
})
export class CopyrightComponent implements OnInit {

  //Variables
  date: Date = new Date();
  year: number = 0;


  ngOnInit(): void {
    this.year = this.date.getFullYear();
  }
}
