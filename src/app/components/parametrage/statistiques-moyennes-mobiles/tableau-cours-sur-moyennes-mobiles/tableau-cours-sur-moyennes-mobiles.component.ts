import {Component, input, InputSignal} from '@angular/core';
import {Ligne} from "../ligne.interface";
import {TranslatePipe} from '@ngx-translate/core';
import {PercentPipe} from '@angular/common';
import {TableauStatistiquesMoyennesMobiles} from '../tableau-statistiques-moyennes-mobiles.class';

@Component({
  selector: 'app-tableau-cours-sur-moyennes-mobiles',
  imports: [
    TranslatePipe,
    PercentPipe
  ],
  templateUrl: './tableau-cours-sur-moyennes-mobiles.component.html',
  styleUrls: ['../tableau-statistiques-moyennes-mobiles.sass', './tableau-cours-sur-moyennes-mobiles.component.sass'],
})
export class TableauCoursSurMoyennesMobilesComponent extends TableauStatistiquesMoyennesMobiles {
  // input/output
  inputDTO: InputSignal<{ moyennesMobiles: number[], lignes: Ligne[] } | undefined> = input(undefined, {
    transform: dto => this.intercepteurDTO(dto), alias: 'dto'
  });
}
