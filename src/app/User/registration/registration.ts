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

if (!password || !confirmPassword) {
return null;
}

if (password.value === confirmPassword.value) {
if (confirmPassword.errors && confirmPassword.errors['mismatch']) {
delete confirmPassword.errors['mismatch'];
confirmPassword.updateValueAndValidity({ emitEvent: false });
}
return null;
}
return { mismatch: true };
}


  onSubmit() {
    if (this.registrationForm.invalid) {           
      this.registrationForm.markAllAsTouched();
      return;
    }                                            
    this.userData = this.registrationForm.value;
    console.log('Registration Data:', this.userData);
    this.router.navigate(['/dashboard'], {
      state: {                                      
        userDetails: this.userData,
      },
    });
    alert('Registration successful');
  }
}



