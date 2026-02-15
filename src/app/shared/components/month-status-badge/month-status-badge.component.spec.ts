import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MonthStatusBadgeComponent } from './month-status-badge.component';

describe('MonthStatusBadgeComponent', () => {
  let component: MonthStatusBadgeComponent;
  let fixture: ComponentFixture<MonthStatusBadgeComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MonthStatusBadgeComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MonthStatusBadgeComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
