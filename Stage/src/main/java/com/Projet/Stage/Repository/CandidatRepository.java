package com.Projet.Stage.Repository;

import com.Projet.Stage.Entity.Candidat;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;


public interface CandidatRepository extends JpaRepository<Candidat, Long> {

    boolean existsByEmail(String email);

    Candidat findCandidatByEmail(String email);

}