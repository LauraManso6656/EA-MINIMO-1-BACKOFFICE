import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { HistorialService } from '../../services/historial-service';
import { Historial, Cambio } from '../../models/historial';

@Component({
  selector: 'app-historial-create',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './historial-create.html'
})
export class HistorialCreate {
  

  nuevoHistorial: Historial = {
    universidad: '',
    cambios: [],
    fechaModificacion: new Date().toISOString()
  };


  nuevoCampo: string = '';
  nuevoValorAnterior: string = '';
  nuevoValorNuevo: string = '';

  constructor(private historialService: HistorialService, private router: Router) {}

  agregarCambio(): void {
    if (this.nuevoCampo.trim() !== '') {
      const cambio: Cambio = {
        camp: this.nuevoCampo,
        valorAnterior: this.nuevoValorAnterior,
        valorNuevo: this.nuevoValorNuevo
      };
      this.nuevoHistorial.cambios.push(cambio);
      
      this.nuevoCampo = '';
      this.nuevoValorAnterior = '';
      this.nuevoValorNuevo = '';
    }
  }

  eliminarCambio(index: number): void {
    this.nuevoHistorial.cambios.splice(index, 1);
  }

  crear(): void {
   
    if (!this.nuevoHistorial.universidad || this.nuevoHistorial.cambios.length === 0) {
      alert("Debes indicar el ID de la universidad y al menos añadir un cambio a la lista.");
      return;
    }

    this.historialService.createHistorial(this.nuevoHistorial).subscribe({
      next: () => {
        
        this.router.navigate(['/historial']);
      },
      error: (err) => {
        console.error('No se pudo crear el historial', err);
        alert('Error al crear. Mira la consola.');
      }
    });
  }

  cancelar(): void {
    this.router.navigate(['/historial']);
  }
}
