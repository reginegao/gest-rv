import { Injectable } from '@angular/core';
import { MOCK_DEMANDE } from '../../../mocks/demande.mock';
import e from 'express';

@Injectable({
  providedIn: 'root'
})
export class DemandeService {

  constructor() { }
  public getAllDemande(filter?: DemandeRvFiltrerModel){let demande =[...MOCK_DEMANDE];
    if(filter && filter.status){
      demande = demande.filter(d => d.status === filter.status);
    }
    if(filter && filter.specialite){
      demande = demande.filter(d => d.specialite === filter.specialite);
    }
    const page = filtreDemande.page || 1;
    const size = filtreDemande.size || environment.limit || 5;
    return { data: DemandeService,
      totalpages:1,
      currentpage:1
      totalItems :demande.length,
      pages :[1]
      size : size
     }; ;
  }
}
