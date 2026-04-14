import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { HistorialService } from '../../services/historial-service';
import { Historial } from '../../models/historial';

@Component({
  selector: 'app-historial-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './historial-dashboard.html'
})
export class HistorialDashboard implements OnInit {
  historials: Historial[] = [];
  currentPage: number = 1;
  limit: number = 10;
  totalPages: number = 1;
  totalItems: number = 0;
  searchQuery: string = '';

  constructor(private historialService: HistorialService, private router: Router) {}

  ngOnInit(): void {
    this.cargarHistoriales();
  }

  cargarHistoriales(): void {
    
    this.historialService.getHistorials(this.currentPage, this.limit, this.searchQuery).subscribe({
      next: (response: any) => {
     
        this.historials = response.data ? response.data : response; 
        
        if (response.pagination) {
          this.currentPage = response.pagination.page;
          this.totalPages = response.pagination.totalPages;
          this.totalItems = response.pagination.total;
        }
      },
      error: (err) => console.error(err)
    });
  }

  buscar(): void {
    this.currentPage = 1; 
    this.cargarHistoriales();
  }

  cambiarPagina(incremento: number): void {
    this.currentPage += incremento;
    this.cargarHistoriales();
  }

  verDetalle(id: string): void {
    this.router.navigate(['/historial', id]);
  }

  irACrear(): void {
    this.router.navigate(['/historial/crear']);
  }

  eliminarHistorial(id: string): void {
    if (confirm('¿Seguro que quieres borrar este registro?')) {
      this.historialService.deleteUniversidad(id).subscribe({
        next: () => this.cargarHistoriales(),
        error: (err) => console.error(err)
      });
    }
  }
}
