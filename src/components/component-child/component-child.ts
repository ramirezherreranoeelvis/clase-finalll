import { Component } from '@angular/core';

@Component({
      selector: 'app-component-child',
      imports: [],
      templateUrl: './component-child.html',
      styleUrl: './component-child.scss',
})
export class ComponentChild {
      nombre = ' nombre a seleccionar';

      alerta() {
            window.alert('hola');
      }
}
