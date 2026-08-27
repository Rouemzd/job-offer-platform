package com.Projet.Stage.Service;

import com.Projet.Stage.Entity.Admin;
import com.Projet.Stage.Repository.AdminRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;
@Service
public class AdminServiceImpl implements AdminService{
    @Autowired
    AdminRepository adminReposetory;
    @Override
    public Admin AjouterAdmin(Admin admin) {

        return adminReposetory.save(admin);
    }

    @Override
    public Admin ModifierAdmin(Admin admin) {
        return adminReposetory.save(admin);
    }

    @Override
    public List<Admin> AfficherAdmin() {
        return adminReposetory.findAll();
    }

    @Override
    public void supprimerAdmin(Long id) {
        adminReposetory.deleteById(id);

    }

    @Override
    public Optional<Admin> AfficherAdminById(Long id) {
        return adminReposetory.findById(id);
    }
}
