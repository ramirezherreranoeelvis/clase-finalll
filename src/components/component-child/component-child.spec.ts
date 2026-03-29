import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ComponentChild } from './component-child';

describe('ComponentChild', () => {
      let component: ComponentChild;
      let fixture: ComponentFixture<ComponentChild>;

      beforeEach(async () => {
            await TestBed.configureTestingModule({
                  imports: [ComponentChild],
            }).compileComponents();

            fixture = TestBed.createComponent(ComponentChild);
            component = fixture.componentInstance;
            await fixture.whenStable();
      });

      it('should create', () => {
            expect(component).toBeTruthy();
      });
});
