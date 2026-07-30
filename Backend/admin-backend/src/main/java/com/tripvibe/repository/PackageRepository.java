package com.tripvibe.repository;

import com.tripvibe.entity.Package;
import org.springframework.data.jpa.repository.JpaRepository;

public interface PackageRepository
        extends JpaRepository<Package, Long> {
}