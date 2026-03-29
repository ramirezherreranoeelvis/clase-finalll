import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { PruebaViewchild } from '../components/prueba-viewchild/prueba-viewchild';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, PruebaViewchild],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly title = signal('clase-final');
}
