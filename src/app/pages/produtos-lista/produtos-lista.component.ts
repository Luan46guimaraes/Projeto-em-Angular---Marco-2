import { Component } from '@angular/core';
import { NgFor } from '@angular/common';
import { RouterLink } from '@angular/router';
import { ProdutoService } from '../../services/produto.service';

@Component({
  selector: 'app-produtos-lista',
  standalone: true,
  imports: [NgFor, RouterLink],
  templateUrl: './produtos-lista.component.html',
  styleUrls: ['./produtos-lista.component.css']
})
export class ProdutosListaComponent {

  produtos: any[] = [];

  constructor(private produtoService: ProdutoService) {}

  ngOnInit() {
    this.produtoService.listar().subscribe(dados => {
      this.produtos = dados;
    });
  }

  remover(id: number) {
    if (!confirm('Deseja realmente excluir?')) return;

    this.produtoService.deletar(id).subscribe(() => {
      this.produtos = this.produtos.filter(p => p.id !== id);
      alert('Produto removido!');
    });
  }
}
