import { CommonModule } from '@angular/common';
import { Component, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterOutlet } from '@angular/router';
import { UserForm } from './user-form/user-form';
import { Product } from './product/product';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,FormsModule,CommonModule,UserForm,Product],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('crud_app');
  
}
