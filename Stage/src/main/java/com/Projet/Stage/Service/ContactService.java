package com.Projet.Stage.Service;

import com.Projet.Stage.Entity.Contact;

import java.util.List;
import java.util.Optional;

public interface ContactService {

    Contact AjouterContact(Contact contact);

    List<Contact> AfficherContact();

    Optional<Contact> AfficherContactById(Long id);

    void supprimerContact(Long id);
}