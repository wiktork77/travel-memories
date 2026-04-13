import {Component, Input, OnInit} from '@angular/core';
import { CommonModule } from '@angular/common';
import {NavbarComponent} from "../navbar/navbar.component";
import {PostListComponent} from "../post-list/post-list.component";
import {AuthService} from "../../services/auth.service";

@Component({
  selector: 'app-main-layout',
  standalone: true,
  imports: [CommonModule, NavbarComponent, PostListComponent],
  templateUrl: './main-layout.component.html',
  styleUrls: ['./main-layout.component.scss']
})
export class MainLayoutComponent implements OnInit {
  @Input() user: any;
  @Input() signOut!: () => void;

  constructor(private authService: AuthService) {}

  async ngOnInit() {
    await this.authService.refreshUser();
  }
}
