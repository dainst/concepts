import {ComponentFixture, TestBed} from '@angular/core/testing';

import {MessagesRack} from './messages-rack.component';

describe('ErrorComponent', () => {
  let component: MessagesRack;
  let fixture: ComponentFixture<MessagesRack>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MessagesRack]
    }).compileComponents();

    fixture = TestBed.createComponent(MessagesRack);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
