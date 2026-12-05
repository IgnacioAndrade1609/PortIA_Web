import { Component, DestroyRef, computed, inject, signal } from '@angular/core';
import { DatePipe } from '@angular/common';
import { Router } from '@angular/router';
import { MatTableModule } from '@angular/material/table';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatDialog } from '@angular/material/dialog';
import { RiskBadgeComponent } from '../../../../shared/components/risk-badge/risk-badge.component';
import { NivelRiesgo } from '../../../../shared/models/riesgo.model';
import { ContainerService } from '../../../../shared/services/container.service';
import { exportToExcel } from '../../../../shared/utils/excel-export.util';
import { UploadComponent } from '../../../containers/pages/upload/upload.component';
import { BulkEditComponent } from '../../../containers/pages/bulk-edit/bulk-edit.component';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [
    DatePipe,
    MatTableModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,
    MatIconModule,
    MatTooltipModule,
    RiskBadgeComponent
  ],
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent {
  private readonly containerService = inject(ContainerService);
  private readonly router = inject(Router);
  private readonly dialog = inject(MatDialog);
  private readonly destroyRef = inject(DestroyRef);
  private readonly refreshTimers: ReturnType<typeof setTimeout>[] = [];

  constructor() {
    this.destroyRef.onDestroy(() => {
      for (const timer of this.refreshTimers) clearTimeout(timer);
      this.refreshTimers.length = 0;
    });
  }

  private readonly todos = this.containerService.lista;

  readonly draftBusqueda = signal('');
  readonly draftRiesgo = signal<NivelRiesgo | 'TODOS'>('TODOS');
  readonly draftNaviera = signal<string | 'TODAS'>('TODAS');

  private readonly busqueda = signal('');
  private readonly riesgoSeleccionado = signal<NivelRiesgo | 'TODOS'>('TODOS');
  private readonly navieraSeleccionada = signal<string | 'TODAS'>('TODAS');

  readonly idSeleccionado = signal<number | null>(null);

  readonly columnas = ['numeroContainer', 'naviera', 'puertoDestino', 'eta', 'nivelRiesgo'];

  readonly navieras = computed(() => {
    const unicas = new Set(this.todos().map(c => c.naviera).filter((n): n is string => !!n));
    return Array.from(unicas);
  });

  readonly filtrados = computed(() => {
    const texto = this.busqueda().trim().toLowerCase();
    const riesgo = this.riesgoSeleccionado();
    const naviera = this.navieraSeleccionada();

    return this.todos().filter(c => {
      const coincideTexto = !texto || c.numeroContainer.toLowerCase().includes(texto);
      const coincideRiesgo = riesgo === 'TODOS' || c.nivelRiesgo === riesgo;
      const coincideNaviera = naviera === 'TODAS' || c.naviera === naviera;
      return coincideTexto && coincideRiesgo && coincideNaviera;
    });
  });

  buscar(): void {
    this.busqueda.set(this.draftBusqueda());
    this.riesgoSeleccionado.set(this.draftRiesgo());
    this.navieraSeleccionada.set(this.draftNaviera());
    this.idSeleccionado.set(null);
  }

  limpiar(): void {
    this.draftBusqueda.set('');
    this.draftRiesgo.set('TODOS');
    this.draftNaviera.set('TODAS');
    this.busqueda.set('');
    this.riesgoSeleccionado.set('TODOS');
    this.navieraSeleccionada.set('TODAS');
    this.idSeleccionado.set(null);
  }

  toggleSeleccion(id: number): void {
    this.idSeleccionado.set(this.idSeleccionado() === id ? null : id);
  }

  verDetalle(): void {
    if (this.idSeleccionado() !== null) this.irADetalle(this.idSeleccionado()!);
  }

  irADetalle(id: number): void {
    this.router.navigate(['/contenedores', id]);
  }

  abrirCargaDocumentos(): void {
    const dialogRef = this.dialog.open(UploadComponent, {
      width: '560px',
      autoFocus: false
    });

    dialogRef.afterClosed().subscribe(seSubieronArchivos => {
      if (!seSubieronArchivos) return;
      this.containerService.cargarContenedores();
      for (const delayMs of [6000, 14000, 25000]) {
        const timer = setTimeout(() => this.containerService.cargarContenedores(), delayMs);
        this.refreshTimers.push(timer);
      }
    });
  }

  abrirEdicionMasiva(): void {
    const dialogRef = this.dialog.open(BulkEditComponent, {
      width: '640px',
      autoFocus: false
    });

    dialogRef.afterClosed().subscribe(seAplicaronCambios => {
      if (seAplicaronCambios) this.containerService.cargarContenedores();
    });
  }

  exportar(): void {
    const filas = this.filtrados().map(c => ({
      'N° Contenedor': c.numeroContainer,
      'N° BL': c.numeroBl ?? '',
      Forwarder: c.nombreForwarder ?? '',
      Naviera: c.naviera ?? '',
      'Terminal origen': c.terminalOrigen ?? '',
      'Terminal destino': c.puertoDestino ?? '',
      'Llegada estimada': c.eta ? new Date(c.eta).toLocaleDateString('es-CL') : '',
      'Días libres demurrage': c.diasLibresDemurrage,
      'Días libres detention': c.diasLibresDetention,
      'Deadline demurrage': c.deadlineDemurrage ? new Date(c.deadlineDemurrage).toLocaleDateString('es-CL') : '',
      'Deadline detention': c.deadlineDetention ? new Date(c.deadlineDetention).toLocaleDateString('es-CL') : '',
      'Estado puerto': c.estadoPuerto ?? '',
      Riesgo: c.nivelRiesgo
    }));
    exportToExcel('mis-contenedores', filas);
  }

  imprimir(): void {
    window.print();
  }
}
