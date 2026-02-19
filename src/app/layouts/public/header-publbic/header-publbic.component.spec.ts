import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HeaderPublbicComponent } from './header-publbic.component';

describe('HeaderPublbicComponent', () => {
  let component: HeaderPublbicComponent;
  let fixture: ComponentFixture<HeaderPublbicComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HeaderPublbicComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(HeaderPublbicComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
