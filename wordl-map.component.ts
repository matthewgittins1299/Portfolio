import { Component } from '@angular/core';
import { ApiService } from '../api.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-wordl-map',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './wordl-map.component.html',
  styleUrl: './wordl-map.component.css'
})
export class WordlMapComponent {
  countryData: any = {};

  constructor (private apiService: ApiService) {}

    setCountryData(event: any) {
      
      this.apiService.setCountryData(event.target.id).subscribe((data: any) => {
        this.countryData = {
          ...data
        }
    })
  }
}
