import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RelationDetails } from './relation-details.component';

describe('RelationOrigin', () => {
  let component: RelationDetails;
  let fixture: ComponentFixture<RelationDetails>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RelationDetails]
    })
    .compileComponents();

    fixture = TestBed.createComponent(RelationDetails);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
