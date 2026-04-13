import {Injectable, signal} from '@angular/core';
import { fetchUserAttributes, getCurrentUser } from 'aws-amplify/auth';

export interface UserProfile {
  userId: string;
  username: string;
  email: string;
  nickname: string;
}

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  currentUser = signal<UserProfile | null>(null);

  constructor() { }

  async refreshUser() {
    try {
      const user = await getCurrentUser();
      const attributes = await fetchUserAttributes();

      this.currentUser.set({
        userId: user.userId,
        username: user.username,
        email: attributes.email || '',
        nickname: attributes.nickname || 'Traveler'
      });

      console.log('AuthService: User loaded', this.currentUser());
    } catch (error) {
      console.error('AuthService: Not authenticated', error);
      this.currentUser.set(null);
    }
  }

  getUser() {
    return this.currentUser();
  }
}
