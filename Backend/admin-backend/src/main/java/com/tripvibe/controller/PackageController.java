package com.tripvibe.controller;

import com.tripvibe.entity.Package;
import com.tripvibe.repository.PackageRepository;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/packages")
@CrossOrigin(origins = "http://localhost:5173")
public class PackageController {

    private final PackageRepository repository;

    public PackageController(PackageRepository repository) {
        this.repository = repository;
    }

    @PostMapping
    public ResponseEntity<Package> savePackage(
            @RequestBody Package pkg) {

        return ResponseEntity.ok(repository.save(pkg));
    }

    @GetMapping
    public ResponseEntity<?> getAllPackages() {
        return ResponseEntity.ok(repository.findAll());
    }
    @DeleteMapping("/{id}")
public ResponseEntity<?> deletePackage(@PathVariable Long id) {

    repository.deleteById(id);

    return ResponseEntity.ok("Package Deleted");
}
}
