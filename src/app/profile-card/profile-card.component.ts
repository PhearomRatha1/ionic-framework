import { Component, OnInit, Input } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-profile-card',
  templateUrl: './profile-card.component.html',
  styleUrls: ['./profile-card.component.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule],
})
export class ProfileCardComponent implements OnInit {

  // Receive user data from parent page
  @Input() user: any;

  constructor() { }

  ngOnInit() {
    // Optional: default values
    if (!this.user) {
      this.user = { name: 'Guest', email: 'guest@example.com' };
    }
  }

}