package com.Projet.Stage.RestController;
import com.Projet.Stage.Entity.Offre;
import com.Projet.Stage.Service.OffreService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping(value = "/offre")
public class OffreRestController {

    @Autowired
    OffreService offreService;

    @PostMapping("/admin/{adminId}")
    public ResponseEntity<?> createOffre(
            @PathVariable Long adminId,
            @RequestParam("title") String title,
            @RequestParam("image") MultipartFile file,
            @RequestParam("description") String description,
            @RequestParam("experience") String experience,
            @RequestParam("salaire") String salaire,
            @RequestParam("address") String address,
            @RequestParam("nomsocite") String nomsocite,
            @RequestParam("datedebut") String datedebut,
            @RequestParam("datefin") String datefin
    ) {
        Offre offre = new Offre();
        offre.setTitle(title);
        offre.setDescription(description);
        offre.setSalaire(salaire);
        offre.setExperience(experience);
        offre.setAddress(address);
        offre.setNomsocite(nomsocite);
        offre.setDatedebut(datedebut);
        offre.setDatefin(datefin);

        try {
            byte[] imageBytes = file.getBytes();
            String fileName = file.getOriginalFilename();
            String uploadDir = System.getProperty("upload.dir",
                    System.getProperty("user.home") + "/uploads/offres/");
            Path path = Paths.get(uploadDir + fileName);
            Files.createDirectories(path.getParent());
            Files.write(path, imageBytes);
            offre.setImage(fileName);
        } catch (IOException e) {
            throw new RuntimeException("Error uploading image", e);
        }

        Offre savedOffre = offreService.AjouterOffre(adminId, offre);
        return ResponseEntity.ok(savedOffre);
    }

    @GetMapping
    public List<Offre> afficherOffre() {
        return offreService.AfficherOffre();
    }

    @DeleteMapping("/{id}")
    public void supprimerOffre(@PathVariable("id") Long id) {
        offreService.supprimerOffre(id);
    }

    @GetMapping("/{id}")
    public Optional<Offre> getOffreById(@PathVariable("id") Long id) {
        return offreService.AfficherOffreById(id);
    }

    @PutMapping("/{id}")
    public Offre modifierOffre(@PathVariable("id") Long id, @RequestBody Offre offre) {
        return offreService.ModifierOffre(offre);
    }
}
