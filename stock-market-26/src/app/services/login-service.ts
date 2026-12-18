import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { LoginModel } from '../model/login-model';
import { Observable } from 'rxjs';
import { LoginReturn } from '../model/login-return';

@Service()
export class LoginService {
    private http = inject(HttpClient);
    login(loginInfo: LoginModel): Observable<LoginReturn>{
        return this.http.post<LoginReturn>("http://localhost:3000/api/user/login", loginInfo);
    }
    register(registerInfo: LoginModel): Observable<any>{
        return this.http.post<any>("http://localhost:3000/api/user/register", registerInfo);
    }
}
