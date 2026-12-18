import { Component, inject, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { StockList } from './stocks/stock-list/stock-list';
import { CreateStock } from './stocks/create-stock/create-stock';
import { LoginService } from './services/login-service';
import { LoginReturn } from './model/login-return';
import { FormsModule } from '@angular/forms';
import { LoginModel } from './model/login-model';

@Component({
  imports: [RouterOutlet, RouterLink, RouterLinkActive, FormsModule],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {

  protected readonly title = signal('stock-market');

  constructor(){
    
  }
}