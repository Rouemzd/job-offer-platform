package com.Projet.Stage.RestController;

import com.Projet.Stage.Entity.Candidat;
import com.Projet.Stage.Repository.CandidatRepository;
import com.Projet.Stage.Service.CandidatService;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.SignatureAlgorithm;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.mail.MailSender;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.Optional;

@RestController
@RequestMapping(value = "/candidat")
public class CandidatRestController {

    private BCryptPasswordEncoder bCryptPasswordEncoder = new BCryptPasswordEncoder();

    @Autowired
    CandidatRepository candidatRepository;

    @Autowired
    CandidatService candidatService;

    @Autowired
    MailSender mailSender;

    @RequestMapping(method = RequestMethod.POST)
    ResponseEntity<?> AjouterCandidat(@RequestBody Candidat candidat) {

        HashMap<String, Object> response = new HashMap<>();

        if (candidatRepository.existsByEmail(candidat.getEmail())) {
            response.put("message", "email exist deja !");
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(response);
        } else {

            String rawPassword = candidat.getMdp();

            candidat.setMdp(this.bCryptPasswordEncoder.encode(rawPassword));

            Candidat savedUser = candidatRepository.save(candidat);

            try {
                SimpleMailMessage message = new SimpleMailMessage();

                message.setTo(candidat.getEmail());
                message.setSubject("Votre compte a été créé");

                message.setText(
                        "Bonjour " + candidat.getPrenom() + ",\n\n" +
                                "Votre compte a été créé avec succès.\n\n" +
                                "Email: " + candidat.getEmail() + "\n" +
                                "Mot de passe: " + rawPassword + "\n\n" +
                                "Veuillez vous connecter, changer votre mot de passe.\n\n" +
                                "Merci."
                );

                mailSender.send(message);

            } catch (Exception e) {
                System.out.println(" Error sending email to: " + candidat.getEmail());
                e.printStackTrace();
                // Don't throw — candidat was saved, email failure should not crash the request
            }

            return ResponseEntity.status(HttpStatus.CREATED).body(savedUser);
        }
    }

    @RequestMapping(method = RequestMethod.GET)
    public List<Candidat> AfficherCandidat() {
        return candidatService.AfficherCandidat();
    }

    @RequestMapping(value = "/{id}", method = RequestMethod.DELETE)
    public void SupprimerCandidat(@PathVariable("id") Long id) {
        candidatService.supprimerCandidat(id);
    }

    @RequestMapping(value = "/{id}", method = RequestMethod.GET)
    public Optional<Candidat> getCandidatById(@PathVariable("id") Long id) {
        return candidatService.AfficherCandidatById(id);
    }

    @RequestMapping(value = "/{id}", method = RequestMethod.PUT)
    public Candidat ModifierCandidat(@PathVariable("id") Long id, @RequestBody Candidat candidat) {

        candidat.setMdp(this.bCryptPasswordEncoder.encode(candidat.getMdp()));

        Candidat newCandidat = candidatService.ModifierCandidat(candidat);

        return newCandidat;
    }

    @PostMapping("/login")
    public ResponseEntity<Map<String, Object>> loginCandidat(@RequestBody Candidat candidat) {

        System.out.println("in login-candidat " + candidat);

        HashMap<String, Object> response = new HashMap<>();

        Candidat userFromDB = candidatRepository.findCandidatByEmail(candidat.getEmail());

        if (userFromDB == null) {
            response.put("message", "Candidat not found!");
            return ResponseEntity.status(HttpStatus.NOT_FOUND).body(response);
        } else {

            boolean compare = this.bCryptPasswordEncoder.matches(candidat.getMdp(), userFromDB.getMdp());

            if (!compare) {
                response.put("message", "Password incorrect!");
                return ResponseEntity.status(HttpStatus.NOT_FOUND).body(response);
            } else {

                String token = Jwts.builder()
                        .claim("data", userFromDB)
                        .signWith(SignatureAlgorithm.HS256, "SECRET")
                        .compact();

                response.put("token", token);

                return ResponseEntity.status(HttpStatus.OK).body(response);
            }
        }
    }
}