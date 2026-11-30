import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Arr } from './arr';

describe('Arr', () => {
  let component: Arr;
  let fixture: ComponentFixture<Arr>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Arr],
    }).compileComponents();

    fixture = TestBed.createComponent(Arr);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
