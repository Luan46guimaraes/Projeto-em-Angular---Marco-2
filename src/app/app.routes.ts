import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { ProdutosListaComponent } from './pages/produtos-lista/produtos-lista.component';
import { LoginComponent } from './pages/login/login.component';
import { ProdutosFormComponent } from './pages/produtos-form/produtos-form.component';
import { ProdutosEditComponent } from './pages/produtos-edit/produtos-edit.component';
import { AuthGuard } from './services/auth.guard';

export const routes: Routes = [
  { path: '', component: HomeComponent }, // HOME SEM LOGIN
  { path: 'login', component: LoginComponent },

  // TODAS AS ROTAS DE PRODUTO PRECISAM DE LOGIN
  { path: 'produtos', component: ProdutosListaComponent, canActivate: [AuthGuard] },
  { path: 'cadastro', component: ProdutosFormComponent, canActivate: [AuthGuard] },
  { path: 'produtos/editar/:id', component: ProdutosEditComponent, canActivate: [AuthGuard] },

  { path: '**', redirectTo: '' }
];
