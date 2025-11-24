import { Component } from '@angular/core';
import { FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { HttpClient } from '@angular/common/http';
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [ReactiveFormsModule, NgIf],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {

  constructor(
    private fb: FormBuilder,
    private http: HttpClient,
    private router: Router
  ) {}

  loginForm = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    senha: ['', [Validators.required, Validators.minLength(4)]]
  });

  entrar() {
    if (this.loginForm.invalid) {
      alert('Preencha os campos corretamente!');
      return;
    }

    const { email, senha } = this.loginForm.value;

    this.http.get<any[]>('http://localhost:3000/usuarios')
      .subscribe(users => {
        const user = users.find(u => u.email === email && u.senha === senha);

        if (user) {
          localStorage.setItem('usuarioLogado', 'true');  // ← Salva o login
          alert('Login realizado com sucesso!');
          this.router.navigate(['/produtos']);
        } else {
          alert('Email ou senha inválidos!');
        }
      });
  }

  // Getters para facilitar validação no HTML
  get email() {
    return this.loginForm.get('email');
  }

  get senha() {
    return this.loginForm.get('senha');
  }
}
