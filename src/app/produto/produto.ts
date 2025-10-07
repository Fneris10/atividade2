import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';

// Interface para o produto
interface Produto {
  id: number;
  nome: string;
  preco: number;
  descricao: string;
  emEstoque: boolean;
}

@Component({
  selector: 'app-produto',
  standalone: true,
  imports: [CommonModule],
  template: `
    <h2>Página de Produtos</h2>

    <!-- Mensagem caso não haja produtos -->
    <div *ngIf="produtos.length === 0" class="alert alert-info">
      Nenhum produto disponível no momento
    </div>

    <!-- Lista de produtos -->
    <div class="row">
      <div class="col-md-4 mb-3" *ngFor="let produto of produtos">
        <div class="card h-100">
          <div class="card-body d-flex flex-column">
            <h5 class="card-title">{{ produto.nome }}</h5>
            <h6 class="card-subtitle mb-2 text-muted">R$ {{ produto.preco.toFixed(2) }}</h6>
            <p class="card-text flex-grow-1">{{ produto.descricao }}</p>

            <div class="d-flex justify-content-between align-items-center">
              <small [class.text-success]="produto.emEstoque" [class.text-danger]="!produto.emEstoque">
                {{ produto.emEstoque ? 'Em estoque' : 'Fora de estoque' }}
              </small>

              <button class="btn"
                      [ngClass]="{'btn-primary': produto.emEstoque, 'btn-secondary': !produto.emEstoque}"
                      [disabled]="!produto.emEstoque"
                      (click)="comprar(produto)">
                Comprar
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  `
})
export class ProdutoComponent {
  // Array de produtos
  produtos: Produto[] = [
    { id: 1, nome: 'Camiseta Básica', preco: 49.9, descricao: 'Camiseta 100% algodão.', emEstoque: true },
    { id: 2, nome: 'Tênis Running', preco: 299.9, descricao: 'Tênis confortável para corrida.', emEstoque: false },
    { id: 3, nome: 'Boné Casual', preco: 39.9, descricao: 'Boné ajustável e leve.', emEstoque: true }
  ];

  constructor(private router: Router) {}

  // Função para redirecionar para a página de detalhes
  comprar(produto: Produto) {
    this.router.navigate(['/produto-detalhe', produto.id]);
  }
}
