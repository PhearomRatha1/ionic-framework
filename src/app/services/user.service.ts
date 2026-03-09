import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root',
})
export class UserService {
  private userData: any = null;

  constructor() {}

  // Save user data
  setUser(user: any) {
    this.userData = user;
  }

  // Get user data
  getUser() {
    return this.userData;
  }
}