import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule } from '@ionic/angular';
import { Router } from '@angular/router';

// Inyectamos nuestro oráculo. (Como tu archivo se llamó cocktail.ts, lo importamos así)
import { CocktailService } from '../services/cocktail';

@Component({
  selector: 'app-categorias',
  templateUrl: './categorias.page.html',
  styleUrls: ['./categorias.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class CategoriasPage implements OnInit {
  // Aquí guardaremos las categorías que lleguen de internet
  categorias: any[] = [];

  constructor(
    private cocktailService: CocktailService,
    private router: Router
  ) { }

  // ngOnInit es el evento que ocurre justo cuando la página se abre
  async ngOnInit() {
    try {
      // Llamamos a la función asincrónica que creamos en el paso anterior
      this.categorias = await this.cocktailService.getCategorias();
    } catch (error) {
      console.error('Error cargando la vista:', error);
    }
  }

  // Esta función se activará cuando el usuario toque una categoría
  verCocteles(nombreCategoria: string) {
    // Viajamos a la página 'lista-cocteles' llevando el nombre de la categoría en la "maleta"
    this.router.navigate(['/lista-cocteles'], { queryParams: { categoria: nombreCategoria } });
  }
}