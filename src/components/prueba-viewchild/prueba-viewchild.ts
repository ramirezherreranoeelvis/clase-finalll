import { Component, ElementRef, viewChild } from '@angular/core';
import { ComponentChild } from '../component-child/component-child';

@Component({
      selector: 'app-prueba-viewchild',
      imports: [ComponentChild, ComponentChild],
      templateUrl: './prueba-viewchild.html',
      styleUrl: './prueba-viewchild.scss',
})
export class PruebaViewchild {
      phtml = viewChild.required<ElementRef<HTMLDivElement>>('phtml');
      childHtml = viewChild.required<ComponentChild>('child');

      eventButton = () => {
            console.log(this.phtml().nativeElement);
            this.phtml().nativeElement.classList = 'hola';
            // seleccion componente
            console.log(this.childHtml().alerta());
      };
}
