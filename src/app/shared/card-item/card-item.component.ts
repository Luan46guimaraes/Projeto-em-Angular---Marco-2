import { Component, Input } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-card-item',
  standalone: true,
  imports: [
    MatCardModule,
    MatButtonModule,
    MatIconModule
  ],
  templateUrl: './card-item.component.html',
  styleUrls: ['./card-item.component.css']   
})
export class CardItemComponent {
  @Input() titulo: string = '';
  @Input() imageUrl: string = '';
}
