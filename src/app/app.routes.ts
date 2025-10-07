import { Routes } from '@angular/router';
import { OrdersListComponent } from './orders-list/orders-list';

export const routes: Routes = [
  { path: '', redirectTo: 'orders', pathMatch: 'full' },
  { path: 'orders', component: OrdersListComponent }
];

