import { Routes } from '@angular/router';
import { Home } from './home';
import { Partners } from './partners'; // Note: Ensure this is lowercase 'partners'
import { About } from './about';
import { Join } from './join';

export const routes: Routes = [
  { path: '', component: Home },
  { path: 'partners', component: Partners },
  { path: 'about', component: About },  // Now matches <a routerLink="/about">
  { path: 'join', component: Join }     // Now matches <a routerLink="/join">
];
