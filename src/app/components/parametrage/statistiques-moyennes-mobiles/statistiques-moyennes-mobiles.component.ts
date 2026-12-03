import {Component, OnInit} from '@angular/core';
import {Select, SelectChangeEvent} from 'primeng/select';
import {ValeursService} from '../../../services/valeurs/valeurs.service';
import {DTOValeur} from '../../../services/valeurs/dto-valeur.interface';
import {LoaderComponent} from '../../loader/loader.component';
import {TranslatePipe} from '@ngx-translate/core';
import {InputText} from 'primeng/inputtext';
import {FormsModule} from '@angular/forms';
import {CoursService} from '../../../services/cours/cours.service';
import {DTOCoursTicker} from '../../../services/cours/dto-cours-ticker.interface';
import {NgClass, PercentPipe} from '@angular/common';
import {Ligne} from './ligne.interface';

@Component({
  selector: 'app-statistiques-moyennes-mobiles',
  imports: [
    Select,
    LoaderComponent,
    TranslatePipe,
    InputText,
    FormsModule,
    PercentPipe,
    NgClass
  ],
  templateUrl: './statistiques-moyennes-mobiles.component.html',
  styleUrl: './statistiques-moyennes-mobiles.component.sass',
})
export class StatistiquesMoyennesMobilesComponent implements OnInit {
  // chargement des valeurs
  protected loading: boolean = true;

  // données pour la vue
  protected valeurs?: DTOValeur[];
  protected saisieMM: string = "200;100;50;20;5";
  protected moyennesMobiles: number[] = this.convertirString(this.saisieMM);
  protected lignes?: Ligne[];

  // privé
  private valeur?: DTOValeur;
  private statistiques: any = {};

  constructor(private valeursService: ValeursService,
              private coursService: CoursService) {
  }

  ngOnInit(): void {
    this.valeursService.chargerValeurs().subscribe(valeurs => {
      valeurs.sort((v1, v2) => v1.libelle.localeCompare(v2.libelle));
      this.valeurs = valeurs;
      this.loading = false;
    });
  }

  protected valeurSelectionnee(event: SelectChangeEvent) {
    this.valeur = event.value;
    this.loading = true;
    this.coursService.chargerCoursTickerWithLimit(this.valeur!.ticker, 100)
      .subscribe(cours => {
        this.calculerStats(this.statistiques, cours);
        this.lignes = this.convertirStatsEnTableau(this.statistiques);
        this.loading = false;
      });
  }

  protected moyennesMobilesModifiees(event: any) {
    this.moyennesMobiles = this.convertirString(event.target.value);
    this.saisieMM = this.convertirArray(this.moyennesMobiles);
    this.statistiques = {};
  }

  private convertirString(liste: string): number[] {
    return liste.split(';')
      .map(v => Number(v))
      .filter(v => Number.isInteger(v) && v > 0);
  }

  private convertirArray(moyennesMobiles: number[]): string {
    if (moyennesMobiles.length > 0) {
      return moyennesMobiles
        .map(m => String(m))
        .reduce((m1, m2) => `${m1};${m2}`);
    }
    return '';
  }

  private calculerStats(statistiques: any, cours: DTOCoursTicker[]) {
    for (let i = cours.length - 1; i > 0; i--) {
      const c1: DTOCoursTicker = cours[i];
      const c2: DTOCoursTicker = cours[i - 1];
      let s = statistiques;
      for (const i of this.moyennesMobiles) {
        if (c1.cloture < c1.moyennesMobiles[i]) {
          s = this.initialiserPropriete(s, 'm-', {});
        } else {
          s = this.initialiserPropriete(s, 'm+', {});
        }
      }
      this.initialiserPropriete(s, 'p', []).push((c2.cloture / c1.cloture) - 1);
    }
  }

  private initialiserPropriete(objet: any, propriete: string, valeurInitiale: any): any {
    if (!objet.hasOwnProperty(propriete)) {
      objet[propriete] = valeurInitiale;
    }
    return objet[propriete];
  }

  private convertirStatsEnTableau(statistiques: any): Ligne[] {
    const resultat: Ligne[] = [];
    this.convertirStatsEnTableau_(statistiques, resultat, []);
    return resultat;
  }

  private convertirStatsEnTableau_(statistiques: any, resultat: Ligne[], moyennesMobiles: string[]) {
    for (const [cle, valeur] of Object.entries(statistiques)) {
      if (cle.startsWith('m')) {
        this.convertirStatsEnTableau_(statistiques[cle], resultat, moyennesMobiles.concat([cle.charAt(1)]));
      }
      if (cle === 'p') {
        resultat.push(this.construireLigne(statistiques['p'], moyennesMobiles));
        break;
      }
    }
  }

  private construireLigne(pourcentages: number[], moyennesMobiles: string[]): Ligne {
    let nbPositif = 0, sommePositif = 0, nbNegatif = 0, sommeNegatif = 0;
    pourcentages.forEach((pourcentage) => {
      if (pourcentage < 0) {
        nbNegatif++;
        sommeNegatif += pourcentage;
      } else {
        nbPositif++;
        sommePositif += pourcentage;
      }
    });
    return {
      moyennesMobiles,
      nbPositif,
      moyennePositif: sommePositif / nbPositif,
      nbNegatif,
      moyenneNegatif: sommeNegatif / nbNegatif
    };
  }
}
