import {ComponentFixture, TestBed} from '@angular/core/testing';

import {DernieresExecutionsBatchsComponent} from './dernieres-executions-batchs.component';
import {BatchService} from '../../../services/batch/batch.service';
import {TranslateModule} from '@ngx-translate/core';
import {provideAnimations} from '@angular/platform-browser/animations';
import {of} from 'rxjs';
import {DTO_BATCHS} from '../../../services/jdd/jdd-batch.dataset';
import {By} from '@angular/platform-browser';
import {DebugElement} from '@angular/core';

describe('DernieresExecutionsBatchsComponent', () => {
  let component: DernieresExecutionsBatchsComponent;
  let fixture: ComponentFixture<DernieresExecutionsBatchsComponent>;

  const mockBatchService = jasmine.createSpyObj('BatchService', ['chargerDernieresExecutions']);

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        DernieresExecutionsBatchsComponent,
        TranslateModule.forRoot({})
      ],
      providers: [
        {provide: BatchService, useValue: mockBatchService},
        provideAnimations()
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(DernieresExecutionsBatchsComponent);
    component = fixture.componentInstance;
  });

  describe('Given #chargerDernieresExecutions renvoie des batchs', () => {
    beforeEach(() => {
      mockBatchService.chargerDernieresExecutions.and.returnValue(of(DTO_BATCHS));
    });

    it('when #ngOnInit then le composant est chargé', () => {
      expect(component).toBeDefined();
      expect(component.loading).toBeTrue();
      fixture.detectChanges(); // appelle le ngOnInit
      expect(component.loading).toBeFalse();
      expect(component.jobInstances).toBeDefined();
      const elDivBatchs: DebugElement[] = fixture.debugElement.queryAll(By.css('.job-instance'));
      expect(elDivBatchs).toHaveSize(DTO_BATCHS.length);
    });
  });
});
