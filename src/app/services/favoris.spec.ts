import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Favoris } from './favoris.js';

describe('FavorisTs', () => {
  let component: Favoris;
  let fixture: ComponentFixture<Favoris>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Favoris],
    }).compileComponents();

    fixture = TestBed.createComponent(Favoris);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
