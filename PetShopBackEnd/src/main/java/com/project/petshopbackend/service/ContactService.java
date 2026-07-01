package com.project.petshopbackend.service;

import com.project.petshopbackend.dto.request.ContactRequest;
import com.project.petshopbackend.entity.Contact;
import com.project.petshopbackend.repository.IContactRepository;
import jakarta.transaction.Transactional;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.Date;

@Service
@Transactional
@RequiredArgsConstructor
public class ContactService {

    private final IContactRepository contactRepository;

    public void saveContact(ContactRequest request) {
        Contact contact = new Contact();
        contact.setName(request.getName());
        contact.setEmail(request.getEmail());
        contact.setMobile(request.getMobile());
        contact.setAddress(request.getAddress());
        contact.setMessage(request.getMessage());
        contact.setCreateDate(new Date());
        contact.setStatus(true);

        contactRepository.save(contact);
    }
}
