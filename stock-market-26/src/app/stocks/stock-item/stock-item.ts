import { Component, input, OnInit, output } from '@angular/core';
import { Stock } from '../../model/stock';

@Component({
  imports: [],
  selector: 'app-stock-item',
  styleUrl: './stock-item.css',
  templateUrl: './stock-item.html',
})
export class StockItem implements OnInit {

  stockSignal = input.required<Stock>();
  stockOutput = output<Stock>();  
  stock!: Stock;

  constructor() {}

  ngOnInit() {
    this.stock = this.stockSignal();
  }

  toggleFavorite() {
    this.stock.favorite = !this.stock.favorite;
    this.stockOutput.emit(this.stock);
  }
}
