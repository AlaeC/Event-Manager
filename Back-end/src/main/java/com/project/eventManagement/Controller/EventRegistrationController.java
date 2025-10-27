package com.project.eventManagement.Controller;


import com.project.eventManagement.Model.EventRegistration;
import com.project.eventManagement.Service.EventRegistrationService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api")
public class EventRegistrationController {

    @Autowired
    private EventRegistrationService service;

    @GetMapping("/eventsRegister")
    public List<EventRegistration> getAllEventsRegister(){
        return service.getAllEventsRegistry();
    }

    @PreAuthorize("hasAuthority('USER')")
    @PostMapping("/eventsRegister")
    public ResponseEntity<?> register(EventRegistration registration){
        boolean success = service.register(registration);
        if (success) {
            return new ResponseEntity<>(HttpStatus.CREATED);
        } else {
            return ResponseEntity.status(HttpStatus.CONFLICT).body("Event is full. Registration not allowed.");
        }
    }

    @PreAuthorize("hasAuthority('USER')")
    @DeleteMapping("/eventsRegister/{id}")
    public ResponseEntity<?> deleteEventRegistration(@PathVariable Long id){
        service.deleteEventRegistration(id);
        return ResponseEntity.noContent().build();
    }



}
