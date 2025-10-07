import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute } from '@angular/router';

// Interface para produto
interface Produto {
  id: number;
  nome: string;
  preco: number;
  descricao: string;
  emEstoque: boolean;
}

@Component({
  selector: 'app-produto-detalhe',
  standalone: true,
  imports: [CommonModule],
  template: `
    <div *ngIf="produto; else naoEncontrado">
      <h2>{{ produto.nome }}</h2>
      <h4>R$ {{ produto.preco.toFixed(2) }}</h4>
      <p>{{ produto.descricao }}</p>
      <p>
        Status: 
        <strong [class.text-success]="produto.emEstoque" [class.text-danger]="!produto.emEstoque">
          {{ produto.emEstoque ? 'Em estoque' : 'Fora de estoque' }}
        </strong>
      </p>
    </div>

    <ng-template #naoEncontrado>
      <div class="alert alert-warning">
        Produto não encontrado.
      </div>
    </ng-template>
  `
})
export class ProdutoDetalheComponent {
  produto: Produto | undefined;

  // Array de produtos (mesmo usado em ProdutoComponent)
  produtos: Produto[] = [
    { id: 1, nome: 'Camiseta Básica', preco: 49.9, descricao: 'Camiseta 100% algodão.', emEstoque: true },
    { id: 2, nome: 'Tênis Running', preco: 299.9, descricao: 'Tênis confortável para corrida.', emEstoque: false },
    { id: 3, nome: 'Boné Casual', preco: 39.9, descricao: 'Boné ajustável e leve.', emEstoque: true }
  ];

  constructor(private route: ActivatedRoute) {
    // Captura o parâmetro id da rota
    const id = Number(this.route.snapshot.paramMap.get('id'));
    // Busca o produto correspondente
    this.produto = this.produtos.find(p => p.id === id);
  }
}
