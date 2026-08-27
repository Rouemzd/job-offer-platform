package com.Projet.Stage.Service;

import com.Projet.Stage.Entity.Candidat;
import com.Projet.Stage.Entity.Offre;
import com.Projet.Stage.Entity.Postulation;
import com.Projet.Stage.Repository.CandidatRepository;
import com.Projet.Stage.Repository.OffreRepository;
import com.Projet.Stage.Repository.PostulationRepository;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.List;
import java.util.Optional;

@Service
public class PostulationServiceImpl implements PostulationService {

    @Autowired
    private PostulationRepository postulationRepository;

    @Autowired
    private CandidatRepository candidatRepository;

    @Autowired
    private OffreRepository offreRepository;

    @Override
    public List<Postulation> afficher() {
        return postulationRepository.findAll();
    }

    @Override
    public Optional<Postulation> afficherPostulationById(Long id) {
        return postulationRepository.findById(id);
    }

    @Override
    public List<Postulation> afficherParCandidat(Long candidatId) {
        return postulationRepository.findByCandidatId(candidatId);
    }

    @Override
    public List<Postulation> afficherParOffre(Long offreId) {
        return postulationRepository.findByOffreId(offreId);
    }

    @Override
    public Postulation ajouterPostulation(Long candidatId, Long offreId, MultipartFile cv) {
        try {
            Candidat candidat = candidatRepository.findById(candidatId)
                    .orElseThrow(() -> new RuntimeException("Candidat introuvable"));

            Offre offre = offreRepository.findById(offreId)
                    .orElseThrow(() -> new RuntimeException("Offre introuvable"));

            if (postulationRepository.findByCandidatIdAndOffreId(candidatId, offreId).isPresent()) {
                throw new RuntimeException("Vous avez déjà postulé à cette offre");
            }

            if (cv == null || cv.isEmpty()) {
                throw new RuntimeException("Veuillez sélectionner un CV");
            }

            String fileName = cv.getOriginalFilename();
            Path path = Paths.get("C:/PFA/frontend/src/assets/uploads/" + fileName);
            Files.createDirectories(path.getParent());
            Files.write(path, cv.getBytes());

            Postulation postulation = new Postulation();
            postulation.setCandidat(candidat);
            postulation.setOffre(offre);
            postulation.setCv(fileName);

            return postulationRepository.save(postulation);

        } catch (IOException e) {
            throw new RuntimeException("Erreur lors de l'upload du CV", e);
        }
    }

    @Override
    public void supprimerPostulation(Long id) {
        if (!postulationRepository.existsById(id)) {
            throw new RuntimeException("Postulation introuvable avec l'id : " + id);
        }
        postulationRepository.deleteById(id);
    }

    @Override
    public List<Postulation> GetOffreByCandidat(Long id) {
        return postulationRepository.findByCandidatId(id);
    }
}
