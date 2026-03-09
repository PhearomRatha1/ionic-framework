import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IonicModule } from '@ionic/angular';
import { ProfilePage } from '../pages/profile/profile.page';
import { UserRoutingModule } from './user-routing.module';

@NgModule({
  declarations: [], // ProfilePage is standalone, so it goes in imports instead
  imports: [
    CommonModule,
    IonicModule,
    UserRoutingModule,
    ProfilePage
  ],
})
export class UserModule {}