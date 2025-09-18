import { Routes } from '@angular/router';
import { Market } from './page/market/market';

export const routes: Routes = [
    {path: '', redirectTo: '/homepage', pathMatch: 'full'},
    {path: 'homepage', component: Market},
];
