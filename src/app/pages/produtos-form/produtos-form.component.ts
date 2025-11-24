import { Component } from '@angular/core';
import { ProdutoService, Produto } from '../../services/produto.service';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-produtos-form',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './produtos-form.component.html',
  styleUrls: ['./produtos-form.component.css']
})
export class ProdutosFormComponent {

  produto: Produto = {
    nome: '',
    preco: 0
  };

  constructor(private produtoService: ProdutoService) {}

  salvar() {
    this.produtoService.salvar(this.produto).subscribe(() => {
      alert('Produto cadastrado com sucesso!');
      this.produto = { nome: '', preco: 0 };
    });
  }
}
