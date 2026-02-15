import { ComponentFixture, TestBed } from '@angular/core/testing';

import { UserTotalCardComponent } from './user-total-card.component';

describe('UserTotalCardComponent', () => {
  let component: UserTotalCardComponent;
  let fixture: ComponentFixture<UserTotalCardComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [UserTotalCardComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(UserTotalCardComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
