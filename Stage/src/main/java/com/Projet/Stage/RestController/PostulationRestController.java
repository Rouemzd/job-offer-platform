package com.Projet.Stage.RestController;

import com.Projet.Stage.Entity.Postulation;
import com.Projet.Stage.Service.PostulationService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping("/postulation")
public class PostulationRestController {

    @Autowired
    private PostulationService postulationService;

    // GET /api/postulation
    @GetMapping
    public List<Postulation> afficherTout() {
        return postulationService.afficher();
    }

    // GET /api/postulation/{id}
    @GetMapping("/{id}")
    public ResponseEntity<?> getPostulationById(@PathVariable Long id) {
        Optional<Postulation> postulation = postulationService.afficherPostulationById(id);
        if (postulation.isPresent()) {
            return ResponseEntity.ok(postulation.get());
        }
        Map<String, String> response = new HashMap<>();
        response.put("message", "Postulation introuvable avec l'id : " + id);
        return ResponseEntity.status(HttpStatus.NOT_FOUND).body(response);
    }

    // GET /api/postulation/candidat/{candidatId}
    @GetMapping("/candidat/{candidatId}")
    public List<Postulation> afficherParCandidat(@PathVariable Long candidatId) {
        return postulationService.afficherParCandidat(candidatId);
    }

    // GET /api/postulation/offre/{offreId}
    @GetMapping("/offre/{offreId}")
    public List<Postulation> afficherParOffre(@PathVariable Long offreId) {
        return postulationService.afficherParOffre(offreId);
    }

    // POST /api/postulation/{candidatId}/{offreId}
    @PostMapping("/{candidatId}/{offreId}")
    public ResponseEntity<?> postuler(
            @PathVariable Long candidatId,
            @PathVariable Long offreId,
            @RequestParam("cv") MultipartFile cv) {

        try {
            Postulation postulation = postulationService.ajouterPostulation(candidatId, offreId, cv);
            return ResponseEntity.status(HttpStatus.CREATED).body(postulation);
        } catch (RuntimeException e) {
            Map<String, String> response = new HashMap<>();
            response.put("message", e.getMessage());
            return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(response);
        }
    }

    // DELETE /api/postulation/{id}
    @DeleteMapping("/{id}")
    public ResponseEntity<?> supprimer(@PathVariable Long id) {
        try {
            postulationService.supprimerPostulation(id);
            Map<String, String> response = new HashMap<>();
            response.put("message", "Postulation supprimée avec succès");
            return ResponseEntity.ok(response);
        } catch (RuntimeException e) {
            Map<String, String> response = new HashMap<>();
            response.put("message", e.getMessage());
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(response);
        }
    }
    @RequestMapping("get-all-by-id-Candidat/{id}")
    public List<Postulation> listReservationByClient(@PathVariable Long id){
        return postulationService.GetOffreByCandidat(id);
    }
}
