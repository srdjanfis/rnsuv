import { Routes } from '@angular/router';
import { Login } from './login/login';
import { StockList } from './stocks/stock-list/stock-list';
import { CreateStock } from './stocks/create-stock/create-stock';
import { authGuard } from './guards/auth-guard';

export const routes: Routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: 'login', component: Login },
  { path: 'stocks/list', component: StockList, canActivate: [authGuard] },
  { path: 'stocks/create', component: CreateStock, canActivate: [authGuard]  },
  { path: '**', redirectTo: '/login' },
];
