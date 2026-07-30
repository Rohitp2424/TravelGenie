package com.tripvibe.config;

import com.tripvibe.entity.Role;
import com.tripvibe.enums.RoleName;
import com.tripvibe.repository.RoleRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

/**
 * Ensures the two application roles (ROLE_ADMIN, ROLE_USER) always exist,
 * regardless of whether data.sql ran (useful for the MySQL profile where
 * ddl-auto=update does not guarantee data.sql executes after table creation).
 */
@Component
public class DataInitializer implements CommandLineRunner {

    private final RoleRepository roleRepository;

    public DataInitializer(RoleRepository roleRepository) {
        this.roleRepository = roleRepository;
    }

    @Override
    public void run(String... args) {
        for (RoleName roleName : RoleName.values()) {
            roleRepository.findByName(roleName).orElseGet(() -> roleRepository.save(new Role(null, roleName)));
        }
    }
}
