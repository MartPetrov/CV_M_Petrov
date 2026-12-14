import { Component } from '@angular/core';
import { SITE } from './data/site-data';
import { Hero } from './sections/hero/hero';
import { Services } from './sections/services/services';
import { Portfolio } from './sections/portfolio/portfolio';
import { Experience } from './sections/experience/experience';
import { Contact } from './sections/contact/contact';

@Component({
  selector: 'app-root',
  imports: [Hero, Services, Portfolio, Experience, Contact],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected readonly name = SITE.name;
  protected readonly year = new Date().getFullYear();
}
