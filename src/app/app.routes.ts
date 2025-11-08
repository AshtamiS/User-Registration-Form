// import { Routes } from '@angular/router';

// export const routes: Routes = [

    
// ];

import { Routes } from '@angular/router';
import { Registration } from './User/registration/registration'; // Import your registration component
import { DashboardComponent } from './dashboard/dashboard'; // Import your dashboard component

export const routes: Routes = [
// When the app loads, redirect to the 'register' page
{ path: '', redirectTo: 'register', pathMatch: 'full' },

// The 'register' path will show the Registration component
{ path: 'register', component: Registration },

// The 'dashboard' path will show the Dashboard component
{ path: 'dashboard', component: DashboardComponent }
];

