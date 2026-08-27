package com.Projet.Stage.Service;

import com.Projet.Stage.Entity.Postulation;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;
import java.util.Optional;

public interface PostulationService {

    List<Postulation> afficher();

    Optional<Postulation> afficherPostulationById(Long id);

    List<Postulation> afficherParCandidat(Long candidatId);

    List<Postulation> afficherParOffre(Long offreId);

    Postulation ajouterPostulation(Long candidatId, Long offreId, MultipartFile cv);

    void supprimerPostulation(Long id);

    List<Postulation> GetOffreByCandidat(Long id);
}
