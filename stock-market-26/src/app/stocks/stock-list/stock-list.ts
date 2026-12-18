import { Component, inject } from '@angular/core';
import { StockService } from '../../services/stock-service';
import { Stock } from '../../model/stock';
import { StockItem } from '../stock-item/stock-item';
import { HttpErrorResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { AsyncPipe } from '@angular/common';

@Component({
  imports: [StockItem, AsyncPipe],
  selector: 'app-stock-list',
  styleUrl: './stock-list.css',
  templateUrl: './stock-list.html',
})
export class StockList {
  
  private stockService = inject(StockService);
  stocks$: Observable<Stock[]> = this.stockService.getAllStocks();
  
  ngOnInit(){
    
  }
  
  // onStockOutput(st: Stock) {
  //   for(let i = 0; i < this.stocks.length; i++) {
  //     if(this.stocks[i].name === st.name) {
  //       this.stocks[i] = st;
  //       break;
  //     }
  //   }
  //   console.log("Updated stocks: ", this.stocks);
  // }
  
  refresh() {
    this.stocks$ =this.stockService.getAllStocks();
  }
  
}
