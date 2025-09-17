import { ComponentFixture, TestBed } from '@angular/core/testing';
import { RegisterComponent } from './register';

describe('RegisterComponent', () => {
  let component: RegisterComponent;
  let fixture: ComponentFixture<RegisterComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RegisterComponent] 
    }).compileComponents();

    fixture = TestBed.createComponent(RegisterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should show error if fields are empty', () => {
    component.submit();
    expect(component.msg).toContain('Please fill all fields');
  });

  it('should show error if passwords do not match', () => {
    component.name = 'Swathi';
    component.email = 'swathi@test.com';
    component.address = 'India';
    component.password = '1234';
    component.repeat = '4321';
    component.submit();
    expect(component.msg).toContain('Passwords do not match');
  });
});
