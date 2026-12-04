import {ComponentFixture, TestBed} from '@angular/core/testing';

import {TableauCoursSurMoyennesMobilesComponent} from './tableau-cours-sur-moyennes-mobiles.component';
import {TranslateModule} from '@ngx-translate/core';

describe('TableauCoursSurMoyennesMobilesComponent', () => {
  let component: TableauCoursSurMoyennesMobilesComponent;
  let fixture: ComponentFixture<TableauCoursSurMoyennesMobilesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        TableauCoursSurMoyennesMobilesComponent,
        TranslateModule.forRoot({})
      ]
    })
      .compileComponents();

    fixture = TestBed.createComponent(TableauCoursSurMoyennesMobilesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
