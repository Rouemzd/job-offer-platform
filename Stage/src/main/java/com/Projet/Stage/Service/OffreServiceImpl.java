package com.Projet.Stage.Service;

import com.Projet.Stage.Entity.Admin;
import com.Projet.Stage.Entity.Offre;
import com.Projet.Stage.Repository.AdminRepository;
import com.Projet.Stage.Repository.OffreRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class OffreServiceImpl implements OffreService {

    @Autowired
    OffreRepository offreRepository;

    @Autowired
    AdminRepository adminRepository;

    @Override
    public Offre AjouterOffre(long adminId, Offre offre) {
        Admin admin = adminRepository.findById(adminId)
                .orElseThrow(() -> new RuntimeException("Admin not found"));
        offre.setAdmin(admin);
        return offreRepository.save(offre);
    }

    @Override
    public Offre ModifierOffre(Offre offre) {
        return offreRepository.save(offre);
    }

    @Override
    public List<Offre> AfficherOffre() {
        return offreRepository.findAll();
    }

    @Override
    public void supprimerOffre(Long id) {
        offreRepository.deleteById(id);
    }

    @Override
    public Optional<Offre> AfficherOffreById(Long id) {
        return offreRepository.findById(id);
    }
}
