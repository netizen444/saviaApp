import { Component } from '@angular/core';
import { PublicNavbar } from '../components/public-navbar/public-navbar';
import { Hero } from '../components/hero/hero';

@Component({
  selector: 'app-landing-page',
  imports: [Hero, PublicNavbar],
  templateUrl: './landing-page.html',
  styleUrl: './landing-page.css',
})
export class LandingPage {}
