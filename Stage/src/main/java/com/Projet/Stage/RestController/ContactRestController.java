package com.Projet.Stage.RestController;

import com.Projet.Stage.Entity.Contact;
import com.Projet.Stage.Service.ContactService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping(value = "/contact")
public class ContactRestController {

    @Autowired
    ContactService contactService;

    @RequestMapping(method = RequestMethod.POST)
    public Contact AjouteContact(@RequestBody Contact contact) {
        return contactService.AjouterContact(contact);
    }

    @RequestMapping(method = RequestMethod.GET)
    public List<Contact> AfficherContact() {
        return contactService.AfficherContact();
    }

    @RequestMapping(value = "/{id}", method = RequestMethod.GET)
    public Optional<Contact> getContactById(@PathVariable("id") Long id) {
        return contactService.AfficherContactById(id);
    }

    @RequestMapping(value = "/{id}", method = RequestMethod.DELETE)
    public void SupprimerContact(@PathVariable("id") Long id) {
        contactService.supprimerContact(id);
    }
}