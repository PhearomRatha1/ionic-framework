import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { CommonModule } from '@angular/common';
import { UppercaseNamePipe } from '../../pipes/uppercase-name.pipe';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.page.html',
  styleUrls: ['./profile.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, UppercaseNamePipe],
})
export class ProfilePage {

  username: string = "John";

  constructor() {}

}