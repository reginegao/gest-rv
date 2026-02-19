import { Component } from '@angular/core';
import { MOCK_DEMANDE } from '../../../mocks/demande.mock';
import { DemandeListeRv } from '../../models/demande.model';

@Component({
  selector: 'app-list-demande',
  imports: [],
  templateUrl: './list-demande.component.html',
  styleUrl: './list-demande.component.css'
})
export class ListDemandeComponent implements OnInit {
  title: string = "Mes demandes de RV";
  demande: DemandeListeRv[] = [];
  filtrer:DemandeRvFiltrerModel = {
    specialite : '',
    status : 'EN_ATTENTE'
    
  
  };

constructor (private demandeService: DemandeService) {
  ngOnInit(): void {
  this.demande = this.demandeService.getAllDemande();
}
}

