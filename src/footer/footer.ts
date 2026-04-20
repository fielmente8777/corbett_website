import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-footer',
  imports: [RouterLink, CommonModule],
  templateUrl: './footer.html',
  styleUrl: './footer.css'
})
export class Footer {
 openSection: string = 'individual'; // default open

  toggleSection(section: string) {
    this.openSection = this.openSection === section ? '' : section;
  }

}
