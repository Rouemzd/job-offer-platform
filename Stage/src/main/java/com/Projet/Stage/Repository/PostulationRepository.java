package com.Projet.Stage.Repository;

import com.Projet.Stage.Entity.Postulation;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface PostulationRepository extends JpaRepository<Postulation, Long> {

    Optional<Postulation> findByCandidatIdAndOffreId(Long candidatId, Long offreId);

    List<Postulation> findByCandidatId(Long candidatId);

    List<Postulation> findByOffreId(Long offreId);
}
