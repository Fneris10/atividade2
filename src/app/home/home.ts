import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule],
  template: `
    <h2>Página Inicial</h2>

    <!-- Botão para mostrar/ocultar banner -->
    <button class="btn btn-outline-primary mb-3" (click)="toggleBanner()">
      {{ showBanner ? 'Ocultar Banner' : 'Mostrar Banner' }}
    </button>

    <!-- Banner promocional -->
    <div *ngIf="showBanner" class="p-4 mb-4 rounded text-white text-center" 
         style="background: linear-gradient(90deg, #007bff, #6610f2);">
      <h4>🎉 Promoção da Semana!</h4>
      <p>Frete grátis para compras acima de R$200!</p>
    </div>

    <p>Explore nossos produtos clicando no menu acima.</p>
  `
})
export class HomeComponent {
  showBanner = true; // propriedade booleana para controlar exibição do banner

  // Função para alternar o banner
  toggleBanner() {
    this.showBanner = !this.showBanner;
  }
}
