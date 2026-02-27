import { Component } from '@angular/core';
import { NgModule } from '@angular/core';
// import { AppRoutingModule } from './app-routing.module';
import { RouterOutlet } from '@angular/router';
import { Footer } from "./components/footer/footer.component";
import { Header } from "./components/header/header.component";
import { NzIconModule } from 'ng-zorro-antd/icon';
import { NzMenuModule } from 'ng-zorro-antd/menu';
import { CommonModule } from '@angular/common';
import { NzButtonModule } from 'ng-zorro-antd/button';
import { NzFormModule } from 'ng-zorro-antd/form';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  imports: [
    // BrowserAnimationsModule, 
    // AppRoutingModule,
    NzIconModule, 
    NzMenuModule,
    NzButtonModule,
    NzFormModule,
    Header,
    Footer,
    CommonModule,
    RouterOutlet,
    FormsModule
  ],
  templateUrl: './app.component.html',
  styleUrl: './app.scss'
})
export class App {
  protected title = 'angular-portfolio';
}
