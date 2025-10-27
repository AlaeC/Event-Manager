package com.project.eventManagement.Config;

import com.project.eventManagement.Model.User;
import com.project.eventManagement.Enum.Role;
import com.project.eventManagement.Repo.UserRepo;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
public class DataInitializer implements CommandLineRunner {

    private final UserRepo userRepo;
    private final PasswordEncoder passwordEncoder;

    public DataInitializer(UserRepo userRepo, PasswordEncoder passwordEncoder) {
        this.userRepo = userRepo;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public void run(String... args) {
        if (userRepo.count() == 0) {
            userRepo.save(new User(null, "super1", passwordEncoder.encode("password"), true, Role.SUPER_ADMIN));
            userRepo.save(new User(null, "super2", passwordEncoder.encode("password"), true, Role.SUPER_ADMIN));
            userRepo.save(new User(null, "super3", passwordEncoder.encode("password"), true, Role.SUPER_ADMIN));
        }
    }
}
