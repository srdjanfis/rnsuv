import { Component, inject } from '@angular/core';
import { LoginModel } from '../model/login-model';
import { FormsModule } from '@angular/forms';
import { LoginService } from '../services/login-service';
import { LoginReturn } from '../model/login-return';
import { Router } from '@angular/router';

@Component({
  imports: [FormsModule],
  selector: 'app-login',
  styleUrl: './login.css',
  templateUrl: './login.html',
})
export class Login {
  loginService = inject(LoginService);
  router = inject(Router);
  
  loginInfo: LoginModel = {
    username: '',
    password: ''
  };
  
  onSubmit(){
    this.loginService.login(this.loginInfo).subscribe({
      next: (value:LoginReturn) => {
        localStorage.setItem('token', value.token);
        this.router.navigate(['/stocks/list']);
      },
      error: (err:any) => {
        console.log('Login error:', err);
        console.log('Status:', err.status);
        console.log('Error body:', err.error);
        console.log('Message:', err.message);
      }
    })
  }
}
