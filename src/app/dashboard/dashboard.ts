import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router'; // You will need to import Router here
import { CommonModule } from '@angular/common';

@Component({
selector: 'app-dashboard',
templateUrl: './dashboard.html',
styleUrls: ['./dashboard.css'],
imports:[CommonModule]
})
export class DashboardComponent implements OnInit {
receivedUserData: any;

constructor(private router: Router) {
// Safely retrieve the state using optional chaining
const userDetails = this.router.getCurrentNavigation()?.extras.state?.['userDetails'];

if (userDetails) {
this.receivedUserData = userDetails;
} else {
// Fallback for direct URL access or refresh
this.receivedUserData = history.state.userDetails;
}
}

ngOnInit(): void {
console.log('User Data received in Dashboard:', this.receivedUserData);
// You can also move the logic from the constructor to ngOnInit if preferred
}
}