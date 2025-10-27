import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Sidebar } from '../components/sidebar/sidebar';
import { Navbar } from '../components/navbar/navbar';

@Component({
  selector: 'app-protected-layout',
  standalone: true,
  imports: [RouterOutlet, Sidebar, Navbar],
  templateUrl: './protected-layout.html',
  styleUrl: './protected-layout.css'
})
export class ProtectedLayout {

}
