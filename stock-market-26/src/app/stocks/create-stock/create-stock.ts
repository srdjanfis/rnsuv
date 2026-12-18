import { Component, inject } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { Stock } from '../../model/stock';
import { StockService } from '../../services/stock-service';
import { HttpErrorResponse } from '@angular/common/http';
import { Router } from '@angular/router';

@Component({
  imports: [ReactiveFormsModule],
  selector: 'app-create-stock',
  styleUrl: './create-stock.css',
  templateUrl: './create-stock.html',
})
export class CreateStock {

  public exchanges: Array<string> = ['NASDAQ', 'NYSE', 'LJSE'];
  private stockService = inject(StockService);
  private fb = inject(FormBuilder);
  private router = inject(Router);
  
  form = this.fb.group({
    name: ['', Validators.required],
    code: ['', Validators.required],
    price: [0, [Validators.required, Validators.min(0)]],
    previousPrice: [0, [Validators.required, Validators.min(0)]],
    exchange: ['', Validators.required],
    favorite: [false]
  });

  onSubmit() {
    this.stockService.createStock(this.form.getRawValue() as Stock).subscribe({
      next: () => {
        this.initializeForm();
        this.router.navigate(['/stocks/list']);
      },
      error: (err: HttpErrorResponse) => alert(err.message),
    });
  }

  initializeForm(){
    this.form.reset({
      name: '', 
      code: '', 
      price: 0, 
      previousPrice: 0, 
      exchange: '', 
      favorite: false
    });
  }
}
