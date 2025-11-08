import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators, AbstractControl, ValidationErrors } from '@angular/forms';
import { RouterLink, RouterOutlet, Router } from "@angular/router";

@Component({
  selector: 'app-registration',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink, RouterOutlet],
  templateUrl: './registration.html',
  styleUrl: './registration.css',
})
export class Registration {
  registrationForm: FormGroup
  userData: any


  constructor(private fb: FormBuilder,
    private router: Router
  ) {
    this.registrationForm = this.fb.group({
      name: ["", [Validators.required, Validators.minLength(3)]],
      email: ["", [Validators.required, Validators.email]],
      password: ["", [Validators.required, Validators.minLength(8), Validators.maxLength(12)]],
      confirmPassword: ['', [Validators.required]]
    }, {
      validators: this.passwordMatchValidator

    })
  }
passwordMatchValidator(control: AbstractControl): ValidationErrors | null {
const password = control.get('password');
const confirmPassword = control.get('confirmPassword');

// Return null if controls don't exist or they haven't been touched yet
if (!password || !confirmPassword) {
return null;
}

// Return null if the fields match
if (password.value === confirmPassword.value) {
// If they were mismatched before, clear the error
if (confirmPassword.errors && confirmPassword.errors['mismatch']) {
delete confirmPassword.errors['mismatch'];
confirmPassword.updateValueAndValidity({ emitEvent: false });
}
return null;
}

// If they don't match, set the 'mismatch' error on the parent group (and optionally on confirmPassword)
return { mismatch: true };
}


  onSubmit() {
    //  check if the form is valid
    if (this.registrationForm.invalid) {           // If invalid, touch all fields to show error messages
      this.registrationForm.markAllAsTouched();
      return;
    }                                              // If valid, proceed
    this.userData = this.registrationForm.value;
    console.log('Registration Data:', this.userData);
    //Navigate to the dashboard
    this.router.navigate(['/dashboard'], {
      state: {                                       // pass data without putting it in the URL
        userDetails: this.userData,
      },
    });
    alert('Registration successful');
  }
}



