import {Component, OnDestroy} from '@angular/core';

import {MenuItem} from 'primeng/api';
import {Menubar} from 'primeng/menubar';
import {CommonModule} from '@angular/common';
import {TranslateService} from '@ngx-translate/core';
import {PortefeuillesService} from '../../services/portefeuilles/portefeuilles.service';
import {Subscription} from 'rxjs';

@Component({
  selector: 'app-header',
  imports: [Menubar, CommonModule],
  templateUrl: './header.component.html',
  styleUrl: './header.component.sass'
})
export class HeaderComponent implements OnDestroy {
  items: MenuItem[] = [];

  private onImportPortefeuilles?: Subscription;
  private onUpdatePortefeuilles?: Subscription;

  constructor(private translateService: TranslateService, private portefeuillesService: PortefeuillesService) {
    this.onImportPortefeuilles = portefeuillesService.onImport(portefeuilles => this.makeItems(translateService));
    this.onUpdatePortefeuilles = portefeuillesService.onUpdate(portefeuilles => this.makeItems(translateService));
    this.makeItems(translateService);
  }

  ngOnDestroy(): void {
    this.onImportPortefeuilles?.unsubscribe();
    this.onUpdatePortefeuilles?.unsubscribe();
  }

  private makeItems(translateService: TranslateService) {
    this.items = [
      {
        label: translateService.instant('COMPOSANTS.HEADER.VALEURS'),
        routerLink: 'valeurs',
        icon: 'pi pi-warehouse'
      },
      {
        label: translateService.instant('COMPOSANTS.HEADER.COURS'),
        routerLink: 'cours',
        icon: 'pi pi-chart-line'
      },
      {
        label: translateService.instant('COMPOSANTS.HEADER.ACHATS_VALEURS'),
        routerLink: 'achats-valeurs',
        icon: 'pi pi-shopping-bag'
      },
      {
        label: translateService.instant('COMPOSANTS.HEADER.DIVIDENDES'),
        routerLink: 'dividendes',
        icon: 'pi pi-gift'
      }
    ];
    if (this.portefeuillesService.auMoinsUnPortefeuilleCorrectementConfigure()) {
      this.items.push({
        label: translateService.instant('COMPOSANTS.HEADER.PORTEFEUILLES'),
        routerLink: 'portefeuilles',
        icon: 'pi pi-book'
      });
      this.items.push({
        label: translateService.instant('COMPOSANTS.HEADER.BOURSICOTAGE'),
        routerLink: 'boursicotage',
        icon: 'pi pi-bell'
      });
    }
    this.items.push({
      label: translateService.instant('COMPOSANTS.HEADER.SOUS_MENU_PARAMETRAGE'),
      icon: 'pi pi-cog',
      items: [
        {
          label: translateService.instant('COMPOSANTS.HEADER.PARAMETRAGE.GESTION_PORTEFEUILLES'),
          routerLink: 'gestion-portefeuilles',
          icon: 'pi pi-wrench'
        },
        {
          label: translateService.instant('COMPOSANTS.HEADER.PARAMETRAGE.GESTION_TABLEAUX'),
          routerLink: 'gestion-tableaux',
          icon: 'pi pi-wrench'
        },
        {
          label: translateService.instant('COMPOSANTS.HEADER.PARAMETRAGE.SAUVEGARDE_RESTAURATION'),
          routerLink: 'sauvegarde-restauration',
          icon: 'pi pi-sync'
        },
        {
          label: translateService.instant('COMPOSANTS.HEADER.PARAMETRAGE.DERNIERES_EXECUTIONS_BATCHS'),
          routerLink: 'dernieres-executions-batchs',
          icon: 'pi pi-book'
        },
        {
          label: translateService.instant('COMPOSANTS.HEADER.PARAMETRAGE.STATISTIQUES_MOYENNES_MOBILES'),
          routerLink: 'statistiques-moyennes-mobiles',
          icon: 'pi pi-search'
        },
        {
          label: translateService.instant('COMPOSANTS.HEADER.PARAMETRAGE.SOUS_MENU_ML'),
          icon: 'pi pi-microchip-ai',
          items: [
            {
              label: translateService.instant('COMPOSANTS.HEADER.PARAMETRAGE.ML.SOUS_MENU_TUTORIELS'),
              icon: 'pi pi-microchip-ai',
              items: [
                {
                  label: translateService.instant('COMPOSANTS.HEADER.PARAMETRAGE.ML.TUTORIELS.REGRESSION_SUPERVISEE'),
                  routerLink: 'regression-supervisee',
                  icon: 'pi pi-microchip-ai'
                },
                {
                  label: translateService.instant('COMPOSANTS.HEADER.PARAMETRAGE.ML.TUTORIELS.CLASSIFICATION_SUPERVISEE_CONVOLUTIVE'),
                  routerLink: 'classification-supervisee-convolutive',
                  icon: 'pi pi-microchip-ai'
                }
              ]
            },
            {
              label: translateService.instant('COMPOSANTS.HEADER.PARAMETRAGE.ML.SOUS_MENU_ETUDES'),
              icon: 'pi pi-microchip-ai',
              items: [
                {
                  label: translateService.instant('COMPOSANTS.HEADER.PARAMETRAGE.ML.ETUDES.GENERATEUR_DONNEES_ENTRAINEMENT_MODELE'),
                  routerLink: 'generateur-donnees-entrainement-modele',
                  icon: 'pi pi-microchip-ai'
                },
                {
                  label: translateService.instant('COMPOSANTS.HEADER.PARAMETRAGE.ML.ETUDES.ENTRAINEMENT_MODELE_REGRESSION_SUPERVISEE'),
                  routerLink: 'entrainement-modele-regression-supervisee',
                  icon: 'pi pi-microchip-ai'
                },
                {
                  label: translateService.instant('COMPOSANTS.HEADER.PARAMETRAGE.ML.ETUDES.ENTRAINEMENT_MODELE_CLASSIFICATION_SUPERVISEE'),
                  routerLink: 'entrainement-modele-classification-supervisee',
                  icon: 'pi pi-microchip-ai'
                }
              ]
            }
          ]
        },
      ]
    });
  }
}
