import { Component, inject } from '@angular/core';
import { ProfessionService } from '../../data/profession.service';

@Component({
  selector: 'app-experience',
  templateUrl: './experience.html',
  styleUrl: './experience.css',
})
export class Experience {
  protected readonly selection = inject(ProfessionService);
  protected readonly profession = this.selection.selected;
}
