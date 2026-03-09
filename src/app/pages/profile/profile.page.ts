import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { LowerCasePipe } from '../..//pipes/lowwercase-name.pipe';
import { ProfileCardComponent } from '../../profile-card/profile-card.component';
import { HighlightDirective } from 'src/app/directives/highlight';
// import { UppercaseNamePipe } from '../../pipes/uppercase-name.pipe';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.page.html',
  styleUrls: ['./profile.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, LowerCasePipe, ProfileCardComponent,HighlightDirective],
})
export class ProfilePage {

  username: string = "MOKA";
  user: any = { name: 'MOKA', email: 'moka@example.com' };

  constructor() {}

}