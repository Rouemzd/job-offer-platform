package com.Projet.Stage.Service;

import com.Projet.Stage.Entity.Candidat;

import java.util.List;
import java.util.Optional;

public interface CandidatService {

    Candidat AjouterCandidat(Candidat candidat);

    Candidat ModifierCandidat(Candidat candidat);

    List<Candidat> AfficherCandidat();

    void supprimerCandidat(Long id);

    Optional<Candidat> AfficherCandidatById(Long id);
}