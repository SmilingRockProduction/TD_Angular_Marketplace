import { Component } from '@angular/core';
import { ProductDto } from '../../model/product-dto';

@Component({
  selector: 'app-market',
  imports: [],
  templateUrl: './market.html',
  styleUrl: './market.scss'
})
export class Market {
  listeOfProduct : ProductDto[] = [];
  displayedColumns: string[] = ['position', 'name', 'weight', 'symbol'];
}
