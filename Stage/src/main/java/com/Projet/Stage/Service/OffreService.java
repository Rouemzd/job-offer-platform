package com.Projet.Stage.Service;

import com.Projet.Stage.Entity.Offre;

import java.util.List;
import java.util.Optional;

public interface OffreService {
    Offre AjouterOffre(long adminId, Offre offre);
    Offre ModifierOffre(Offre offre);
    List<Offre> AfficherOffre();
    void supprimerOffre(Long id);
    Optional<Offre> AfficherOffreById(Long id);
}
