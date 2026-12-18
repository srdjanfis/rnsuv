import { inject, Service } from '@angular/core';
import { Stock } from '../model/stock';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Service()
export class StockService {
  
  private http = inject(HttpClient);
  getAllStocks(): Observable<Stock[]> {
    return this.http.get<Stock[]>('http://localhost:3000/api/stock');
  }

  createStock(s: Stock): Observable<unknown> {
    return this.http.post<Stock>('http://localhost:3000/api/stock', s);
  }

}
