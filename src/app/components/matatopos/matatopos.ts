import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-matatopos',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './matatopos.html',
  styleUrls: ['./matatopos.css']
})
export class MatatoposComponent implements OnInit {
  tamanoCuadricula = 4; 
  filaActiva: number | null = null;
  columnaActiva: number | null = null;
  marcador = 0;

  constructor() { }

  ngOnInit(): void {
    this.generarTopo();
  }

  obtenerCuadricula(): number[][] {
    return Array.from({ length: this.tamanoCuadricula }, () => Array(this.tamanoCuadricula).fill(0));
  }

  generarTopo(): void {
    this.filaActiva = Math.floor(Math.random() * this.tamanoCuadricula);
    this.columnaActiva = Math.floor(Math.random() * this.tamanoCuadricula);
  }

  golpearTopo(fila: number, columna: number): void {
    if (fila === this.filaActiva && columna === this.columnaActiva) {
      this.marcador++;
      this.generarTopo();
    }
  }
}
