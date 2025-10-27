package com.project.eventManagement.Service;


import com.project.eventManagement.Model.Event;
import com.project.eventManagement.Model.EventRegistration;
import com.project.eventManagement.Repo.RegistrationRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class EventRegistrationService {

    @Autowired
    private RegistrationRepo repo;

    public List<EventRegistration> getAllEventsRegistry() {
        return repo.findAll();
    }

    public boolean register(EventRegistration registration) {
        Event event = registration.getEvent();
        long currentRegistrations = repo.countByEventId(event.getId());
        if (currentRegistrations < event.getNumber_places()) {
            repo.save(registration);
            return true;
        } else {
            return false;
        }
    }

    public void deleteEventRegistration(Long id) {
        repo.deleteById(id);
    }
}
