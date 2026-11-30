import { Component } from '@angular/core';
import { PROFILE } from '../../data/portfolio-data';
import { RevealDirective } from '../../directives/reveal.directive';

@Component({
  selector: 'app-about',
  standalone: true,
  imports: [RevealDirective],
  templateUrl: './about.component.html',
  styleUrl: './about.component.css',
})
export class AboutComponent {
  profile = PROFILE;
}
