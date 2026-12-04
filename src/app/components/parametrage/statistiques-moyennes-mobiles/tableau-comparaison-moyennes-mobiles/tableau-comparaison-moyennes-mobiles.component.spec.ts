import {ComponentFixture, TestBed} from '@angular/core/testing';

import {TableauComparaisonMoyennesMobilesComponent} from './tableau-comparaison-moyennes-mobiles.component';
import {TranslateModule} from '@ngx-translate/core';

describe('TableauComparaisonMoyennesMobilesComponent', () => {
  let component: TableauComparaisonMoyennesMobilesComponent;
  let fixture: ComponentFixture<TableauComparaisonMoyennesMobilesComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        TableauComparaisonMoyennesMobilesComponent,
        TranslateModule.forRoot({})
      ]
    })
      .compileComponents();

    fixture = TestBed.createComponent(TableauComparaisonMoyennesMobilesComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
