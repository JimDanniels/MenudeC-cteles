import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { IonicModule, ToastController } from '@ionic/angular';
import { ActivatedRoute } from '@angular/router';
import { addIcons } from 'ionicons';
import { heart, bookmarkOutline } from 'ionicons/icons';

// 1. Inyectamos los moldes y el oráculo
import { CocktailService, Coctel } from '../services/cocktail';

@Component({
  selector: 'app-lista-cocteles',
  templateUrl: './lista-cocteles.page.html',
  styleUrls: ['./lista-cocteles.page.scss'],
  standalone: true,
  imports: [IonicModule, CommonModule, FormsModule]
})
export class ListaCoctelesPage implements OnInit {
  nombreCategoria: string = '';
  cocteles: Coctel[] = [];
  cargando: boolean = true; // Tu idea: Estado de carga

  // Variables para controlar la Ventana Modal
  modalAbierta: boolean = false;
  coctelSeleccionado: string = '';

  // Categorías de ejemplo para guardar favoritos (pide la rúbrica)
  listasFavoritos = ['Mis Favoritos', 'Para el Fin de Semana', 'Probar después'];

  constructor(
    private route: ActivatedRoute,       // Para leer la URL
    private cocktailService: CocktailService, // Nuestro Oráculo
    private toastController: ToastController  // Para el mensajito de éxito
  ) {
    addIcons({ heart, bookmarkOutline });
  }

  async ngOnInit() {
    // 2. "Atrapar el recado" de la URL
    this.route.queryParams.subscribe(async params => {
      if (params['categoria']) {
        this.nombreCategoria = params['categoria'];

        try {
          // 3. Llamar al Oráculo
          this.cocteles = await this.cocktailService.getCoctelesPorCategoria(this.nombreCategoria);
        } catch (error) {
          console.error("Error al cargar los cócteles");
        } finally {
          this.cargando = false; // Apagamos el estado de carga
        }
      }
    });
  }

  // 4. LÓGICA DE LA MODAL
  abrirModal(nombreCoctel: string) {
    this.coctelSeleccionado = nombreCoctel;
    this.modalAbierta = true;
  }

  cerrarModal() {
    this.modalAbierta = false;
    this.coctelSeleccionado = '';
  }

  // 5. LÓGICA DEL TOAST (Guardar Favorito)
  async guardarFavorito(lista: string) {
    // Cerramos la modal primero
    this.cerrarModal();

    // Creamos y mostramos el Toast (El Aprendizaje Esperado)
    const toast = await this.toastController.create({
      message: `¡${this.coctelSeleccionado} guardado en ${lista}!`,
      duration: 2500, // Desaparece en 2.5 segundos
      position: 'bottom',
      color: 'success',
      icon: 'checkmark-circle'
    });

    await toast.present();
  }
}