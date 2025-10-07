import { Routes } from '@angular/router';
import { HomeComponent } from './home/home';
import { ProdutoComponent } from './produto/produto';  // novo import
import { ProdutoDetalheComponent } from './produto-detalhe/produto-detalhe';
import { SobreComponent } from './sobre/sobre';


export const routes: Routes = [
  { path: '', redirectTo: '/home', pathMatch: 'full' },
   { path: 'home', component: HomeComponent },
   { path: 'produtos', component: ProdutoComponent },  // nova rota
   { path: 'produto-detalhe/:id', component: ProdutoDetalheComponent },
  { path: 'sobre', component: SobreComponent }


];
