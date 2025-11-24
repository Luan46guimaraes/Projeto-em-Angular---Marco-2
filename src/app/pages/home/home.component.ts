import { Component } from '@angular/core';
import { CardItemComponent } from '../../shared/card-item/card-item.component';
import { NgFor } from '@angular/common';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CardItemComponent, NgFor],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {

  produtos = [
    {
      titulo: 'Dipirona',
      imageUrl: 'assets/farmacia/dipirona.jpg'
    },
    {
      titulo: 'Ibuprofeno',
      imageUrl: 'assets/farmacia/ibuprofeno.jpg'
    },
    {
      titulo: 'Paracetamol',
      imageUrl: 'assets/farmacia/paracetamol.jpg'
    },
    {
      titulo: 'Vitamina C',
      imageUrl: 'assets/farmacia/vitaminaC.jpg'
    }
  ];
}
