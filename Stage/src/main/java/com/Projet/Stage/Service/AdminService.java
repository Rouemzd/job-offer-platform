package com.Projet.Stage.Service;

import com.Projet.Stage.Entity.Admin;

import java.util.List;
import java.util.Optional;

public interface AdminService {
    Admin AjouterAdmin(Admin admin);
    Admin ModifierAdmin (Admin admin);
    List<Admin> AfficherAdmin();
    void supprimerAdmin(Long id);
    Optional<Admin> AfficherAdminById(Long id);
}
