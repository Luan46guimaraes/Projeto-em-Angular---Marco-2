import { Component } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ProdutoService, Produto } from '../../services/produto.service';

@Component({
  selector: 'app-produtos-edit',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './produtos-edit.component.html',
  styleUrls: ['./produtos-edit.component.css']
})
export class ProdutosEditComponent {

  produto: Produto = {
    id: 0,
    nome: '',
    preco: 0
  };

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private produtoService: ProdutoService
  ) {}
  
ngOnInit() {
  const id = Number(this.route.snapshot.paramMap.get('id'));
  console.log("ID recebido:", id);

  this.produtoService.buscarPorId(id).subscribe((dados) => {
    console.log("Produto carregado:", dados);
    this.produto = dados;
  });
}

salvar() {
  console.log("Cliquei no salvar");
  console.log("Produto enviado:", this.produto);

  this.produtoService.atualizar(this.produto).subscribe({
    next: () => {
      console.log("Atualizou no servidor!");
      alert('Produto atualizado com sucesso!');
      this.router.navigate(['/produtos']);
    },
    error: (erro) => {
      console.error("Erro ao atualizar:", erro);
      alert("Erro ao atualizar");
    }
  });
}
}
