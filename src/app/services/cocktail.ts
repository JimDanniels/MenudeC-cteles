import { Injectable } from '@angular/core';
import { CapacitorHttp, HttpResponse } from '@capacitor/core';

// Así viene el dato de la API cuando pedimos las categorías
export interface Categoria {
  strCategory: string;
}

// Así viene el dato de la API cuando pedimos los cócteles de una categoría
export interface Coctel {
  strDrink: string;       // El nombre del trago
  strDrinkThumb: string;  // La URL de la foto del trago
  idDrink: string;        // El ID único del trago
}

@Injectable({
  providedIn: 'root'
})
export class CocktailService {
  private baseUrl = 'https://www.thecocktaildb.com/api/json/v1/1';

  constructor() { }

  async getCategorias() {
    const options = {
      url: `${this.baseUrl}/list.php?c=list`
    };

    try {
      const response: HttpResponse = await CapacitorHttp.get(options);
      return response.data.drinks;
    } catch (error) {
      console.error('Error al obtener categorías:', error);
      throw error;
    }
  }

  async getCoctelesPorCategoria(categoria: string) {
    const options = {
      url: `${this.baseUrl}/filter.php?c=${categoria}`
    };

    try {
      const response: HttpResponse = await CapacitorHttp.get(options);
      return response.data.drinks;
    } catch (error) {
      console.error('Error al obtener cócteles:', error);
      throw error;
    }
  }
}