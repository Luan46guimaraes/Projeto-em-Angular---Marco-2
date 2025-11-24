import { inject } from '@angular/core';
import { Router, CanActivateFn } from '@angular/router';

export const AuthGuard: CanActivateFn = () => {
  const router = inject(Router);

  const logado = localStorage.getItem('usuarioLogado');

  if (!logado) {
    router.navigate(['/login']);
    return false;
  }

  return true;
};
