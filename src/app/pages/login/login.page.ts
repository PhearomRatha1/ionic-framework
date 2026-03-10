import { CommonModule } from '@angular/common';
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone:true,
  imports:[IonicModule,CommonModule,FormsModule]
})
export class LoginPage {
  username: string = "";
  email: string = "";
  psw: string = "hot mes ";

  constructor() { }

  login() {
    console.log("your typ psw:", this.psw);
    console.log("your type name:", this.username);
    console.log("your type email:", this.email);
  }

  forgotPassword() {
    console.log("Forgot password clicked");
  }

  signup() {
    console.log("Signup clicked");
  }

}
