package com.Projet.Stage.Entity;
import jakarta.persistence.*;
import lombok.Data;

@Entity
@Data
public class Postulation {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne
    @JoinColumn(name = "candidat_id")
    private Candidat candidat;

    @ManyToOne
    @JoinColumn(name = "offre_id")
    private Offre offre;

    private String cv;
}
