package com.project.petshopbackend.entity;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.Table;
import lombok.Getter;
import lombok.Setter;

@Entity
@Table(name = "tbl_contact")
@Getter
@Setter
public class Contact extends BaseEntity {

    @Column(name = "name", length = 300, nullable = false)
    private String name;

    @Column(name = "email", length = 300, nullable = false)
    private String email;

    @Column(name = "mobile", length = 100, nullable = false)
    private String mobile;

    @Column(name = "address", length = 500, nullable = false)
    private String address;

    @Column(name = "message", length = 1000, nullable = false)
    private String message;

    public Contact() {
        super();
    }
}
