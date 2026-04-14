import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router } from '@angular/router';
import { HistorialService } from '../../services/historial-service';
import { Historial } from '../../models/historial';

@Component({
  selector: 'app-historial-detail',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './historial-detail.html'
})
export class HistorialDetail implements OnInit {
  historial!: Historial;
  cargando: boolean = true;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private historialService: HistorialService
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.historialService.getHistorial(id).subscribe({
        next: (data) => {
          this.historial = data;
          this.cargando = false;
        },
        error: (err) => {
          console.error(err);
          this.volver(); 
        }
      });
    }
  }

  volver(): void {
    this.router.navigate(['/historial']);
  }
}
