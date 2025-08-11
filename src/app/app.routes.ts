import { Routes } from '@angular/router';
import { About } from './components/about/about';
import { Portfolio } from './components/portfolio/portfolio';
import { Contact } from './components/contact/contact';
import { Home } from './components/home/home';

export const routes: Routes = [
  { path: '', redirectTo: '/home', pathMatch: 'full' ,title: 'Home' },
  { path: 'home', component: Home, title: 'Home' },
  { path: 'about', component: About, title: 'About' },
  { path: 'portfolio', component: Portfolio, title: 'Portfolio' },
  { path: 'contact', component: Contact, title: 'Contact' },
  { path: '**', redirectTo: '/home', title: 'Home' }
];
