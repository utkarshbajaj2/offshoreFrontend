import { Component } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { HttpClientModule } from '@angular/common/http';
import { CommonModule } from '@angular/common';

interface Password {
  emp_id: string;
  password: string;
  id_card: number;
}

@Component({
  selector: 'app-password-register',
  standalone: true,
  imports: [FormsModule, HttpClientModule, CommonModule],
  templateUrl: './password-register.component.html',
  styleUrls: ['./password-register.component.css']
})
export class PasswordRegisterComponent {

  password: Password = {
    emp_id: '',
    password: '',
    id_card: 0,
  };

  comfirmPassword: string = '';
  passwordError: string = '';
  registrationMessage: string = '';

  onSubmit() {
    if (this.passwordError || this.registrationMessage) {
      // Do not submit if errors
      return;
    }
    // Add your submit logic here, e.g. HTTP call
    console.log('Form submitted', this.password);
  }

  validatePassword() {
    const password = this.password.password;
    const hasNumber = /\d/.test(password);
    const hasUpperCase = /[A-Z]/.test(password);
    const hasSpecialChar = /[@$!%*?&#]/.test(password);

    if (password.length < 8) {
      this.passwordError = 'Password must be at least 8 characters long.';
    } else if (!hasNumber) {
      this.passwordError = 'Password must contain at least one number.';
    } else if (!hasUpperCase) {
      this.passwordError = 'Password must contain at least one uppercase.';
    } else if (!hasSpecialChar) {
      this.passwordError = 'Password must contain at least one special character.';
    } else {
      this.passwordError = '';
    }
  }

  registerUser() {
    if (this.password.password !== this.comfirmPassword) {
      this.registrationMessage = 'Passwords do not match. Please try again.';
    } else {
      this.registrationMessage = '';
    }
  }
}
