import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HousePhotosComponent } from './house-photos.component';

describe('HousePhotosComponent', () => {
  let component: HousePhotosComponent;
  let fixture: ComponentFixture<HousePhotosComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HousePhotosComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HousePhotosComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
