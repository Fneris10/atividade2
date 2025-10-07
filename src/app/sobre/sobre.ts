import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-sobre',
  standalone: true,
  imports: [CommonModule],
  template: `
    <h2>Sobre Nós</h2>
    <p>
      Nossa loja foi criada para oferecer produtos de qualidade e proporcionar uma experiência de compra agradável e segura. 
      Trabalhamos para atender todos os clientes com atenção, rapidez e comprometimento.
    </p>
    <p>
      Nosso objetivo é tornar suas compras online simples, confiáveis e satisfatórias.  
      Aproveite nossas promoções e descubra nossos produtos!
    </p>
    <hr>
    <p>
      <strong>RA:</strong> 248433<br>
      <strong>Nome:</strong> Felipe Neris
    </p>
  `
})
export class SobreComponent {}
