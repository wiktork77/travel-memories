import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet } from '@angular/router';
import { AmplifyAuthenticatorModule } from '@aws-amplify/ui-angular';

import { NavbarComponent } from './components/navbar/navbar.component';
import {MainLayoutComponent} from "./components/main-layout/main-layout.component";

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, AmplifyAuthenticatorModule, NavbarComponent, MainLayoutComponent],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'travel-memories-v16';

  public formFields = {
    signUp: {
      nickname: {
        label: 'Nickname',
        placeholder: 'What should we call you?',
        required: true,
        order: 1
      },
      username: {
        label: 'Email Address',
        placeholder: 'Enter your email',
        required: true,
        order: 2
      },
      password: {
        label: 'Password',
        placeholder: 'Minimum 8 characters',
        required: true,
        order: 3
      },
      confirm_password: {
        label: 'Confirm Password',
        placeholder: 'Re-enter your password',
        required: true,
        order: 4
      }
    },
    signIn: {
      username: {
        label: 'Email Address',
        placeholder: 'Enter your email',
      }
    }
  };
}
