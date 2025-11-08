import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
    selector: 'app-dashboard',
    templateUrl: './dashboard.html',
    styleUrls: ['./dashboard.css'],
    imports: [CommonModule]
})
export class DashboardComponent implements OnInit {
    receivedUserData: any;

    constructor(private router: Router) {
        const userDetails = this.router.getCurrentNavigation()?.extras.state?.['userDetails'];

        if (userDetails) {
            this.receivedUserData = userDetails;
        } else {
            this.receivedUserData = history.state.userDetails;
        }
    }

    ngOnInit(): void {
        console.log('User Data received in Dashboard:', this.receivedUserData);
    }
}