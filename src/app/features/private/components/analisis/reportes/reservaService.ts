import { HttpClient } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../../../../../environments/environment';

export interface ServicioMasSolicitado {
  servicio: string;
  cantidad: number;
}

@Injectable({
  providedIn: 'root'
})
export class ReservaService {

  private http = inject(HttpClient);

  private Url = environment.apiUrl + '/admin/reservas';

  findServiciosMasSolicitados(): Observable<ServicioMasSolicitado[]> {
    return this.http.get<ServicioMasSolicitado[]>(
      `${this.Url}/servicios-mas-solicitados`
    );
  }
}