import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import {Navbar} from "../navbar/navbar";
import {Footer} from "../footer/footer";

@Component({
  selector: 'app-public-layout',
  standalone: true,
  imports: [Navbar, Footer,RouterOutlet],
  templateUrl: './public-layout.html',
  styleUrl: './public-layout.scss',
})
export class PublicLayout {}
