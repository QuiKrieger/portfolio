import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PROFILE } from '../../data/portfolio-data';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './header.component.html',
  styleUrl: './header.component.css',
})
export class HeaderComponent {
  profile = PROFILE;
  year = new Date().getFullYear();
}
