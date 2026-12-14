import { ComponentFixture, TestBed } from '@angular/core/testing';

import { FighterCardComponent } from './fighter-card.component';

describe('FighterCardComponent', () => {
  let component: FighterCardComponent;
  let fixture: ComponentFixture<FighterCardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [FighterCardComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(FighterCardComponent);
    component = fixture.componentInstance;
    // El @Input es obligatorio: hay que pasarle un combatiente antes de renderizar
    fixture.componentRef.setInput('fighter', {
      id: 1,
      name: 'Ignis el Temible',
      faction: 'dragon',
      health: 120,
      maxHealth: 120,
      attackPower: 35,
      status: 'listo',
      victories: 4,
      registeredAt: new Date(),
    });
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
