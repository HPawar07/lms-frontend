import { Component } from '@angular/core';
import {CommonModule} from "@angular/common";
import {RouterModule} from "@angular/router";
import {MatToolbarModule} from "@angular/material/toolbar";
import {MatButtonModule} from "@angular/material/button";
import {MatIconModule} from "@angular/material/icon";
import {MatInputModule} from "@angular/material/input";
import {MatMenuModule} from "@angular/material/menu";
import {MatBadgeModule} from "@angular/material/badge";
import {MatFormFieldModule} from "@angular/material/form-field";
import {signal} from "@angular/core";
import {MatSidenavModule} from "@angular/material/sidenav";
import {MatListModule} from "@angular/material/list";


@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [ CommonModule,
    RouterModule,
    MatToolbarModule,
    MatButtonModule,
    MatIconModule,
    MatInputModule,
    MatMenuModule,
    MatBadgeModule,
    MatFormFieldModule,
    MatSidenavModule,
    MatListModule],
  templateUrl: './navbar.html',
  styleUrl: './navbar.scss',
})
export class Navbar {

      readonly isMobileMenuOpen = signal(false);

      toggleMobileMenu() {
        this.isMobileMenuOpen.update((value) => !value);
      }

      closeMobileMenu() {
      this.isMobileMenuOpen.set(false);
      }
}
