package com.Projet.Stage.Entity;

import jakarta.persistence.*;
import lombok.Data;

@Entity
@Data
public class Offre
{
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)

    private long id;
    private String title;
    @Lob
    @Column(columnDefinition = "LONGTEXT")
    private String image;
    private String description;
    private String experience;
    private String salaire;
    private String address;
    private String nomsocite;
    private String datedebut;
    private String datefin;
    @ManyToOne
    private  Admin admin;
}
