import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PruebaViewchild } from './prueba-viewchild';

describe('PruebaViewchild', () => {
  let component: PruebaViewchild;
  let fixture: ComponentFixture<PruebaViewchild>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PruebaViewchild],
    }).compileComponents();

    fixture = TestBed.createComponent(PruebaViewchild);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
