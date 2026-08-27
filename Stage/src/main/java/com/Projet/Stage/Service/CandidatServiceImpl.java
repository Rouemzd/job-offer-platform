package com.Projet.Stage.Service;

import com.Projet.Stage.Entity.Candidat;
import com.Projet.Stage.Repository.CandidatRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class CandidatServiceImpl implements CandidatService {

    @Autowired
    CandidatRepository candidatRepository;

    @Override
    public Candidat AjouterCandidat(Candidat candidat) {
        return candidatRepository.save(candidat);
    }

    @Override
    public Candidat ModifierCandidat(Candidat candidat) {
        return candidatRepository.save(candidat);
    }

    @Override
    public List<Candidat> AfficherCandidat() {
        return candidatRepository.findAll();
    }

    @Override
    public void supprimerCandidat(Long id) {
        candidatRepository.deleteById(id);
    }

    @Override
    public Optional<Candidat> AfficherCandidatById(Long id) {
        return candidatRepository.findById(id);
    }
}