import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LitpostulationsComponent } from './litpostulations.component';

describe('LitpostulationsComponent', () => {
  let component: LitpostulationsComponent;
  let fixture: ComponentFixture<LitpostulationsComponent>;

  beforeEach(() => {
    TestBed.configureTestingModule({
      declarations: [LitpostulationsComponent]
    });
    fixture = TestBed.createComponent(LitpostulationsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
