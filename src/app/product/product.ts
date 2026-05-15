import { Component, OnInit } from '@angular/core';
import { Getdata } from '../getdata';

@Component({
  selector: 'app-product',
  imports: [],
  templateUrl: './product.html',
  styleUrl: './product.css',
})
export class Product implements OnInit{
  constructor(private getdata:Getdata){

  }
  ngOnInit():void{
    this.getdata.getAllProducts().subscribe({
      next:(data)=>{
          console.log(data);
      },
      error:(error)=>{
        console.log(error);
      }
    })

  }

}
