import { ComponentFixture, TestBed } from '@angular/core/testing';
// 1. Correct class name is DashboardComponent
import { DashboardComponent } from './dashboard';

// 2. Describe the correct component name
describe('DashboardComponent', () => {
let component: DashboardComponent;
let fixture: ComponentFixture<DashboardComponent>;

beforeEach(async () => {
await TestBed.configureTestingModule({
// 3. Components go into the 'declarations' array
declarations: [DashboardComponent]
})
.compileComponents();
});

beforeEach(() => {
// 4. Create the correct component
fixture = TestBed.createComponent(DashboardComponent);
component = fixture.componentInstance;
fixture.detectChanges();
});

it('should create', () => {
expect(component).toBeTruthy();
});
});