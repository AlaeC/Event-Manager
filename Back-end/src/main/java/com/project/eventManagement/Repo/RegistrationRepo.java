package com.project.eventManagement.Repo;

import com.project.eventManagement.Model.EventRegistration;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

/**
 * @author LENOVO
 **/

@Repository
public interface RegistrationRepo extends JpaRepository<EventRegistration, Long> {
    long countByEventId(Long eventId);
}
