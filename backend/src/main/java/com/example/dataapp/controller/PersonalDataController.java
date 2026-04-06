package com.example.dataapp.controller;

import com.example.dataapp.model.PersonalData;
import com.example.dataapp.repository.PersonalDataRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/persons")
@CrossOrigin(origins = "*") // Allow requests from frontend
public class PersonalDataController {

    @Autowired
    private PersonalDataRepository repository;

    @GetMapping
    public List<PersonalData> getAll(@RequestParam(required = false) String search) {
        if (search != null && !search.trim().isEmpty()) {
            return repository.findByNamaLengkapContainingIgnoreCaseOrNikContainingIgnoreCase(search, search);
        }
        return repository.findAll();
    }

    @GetMapping("/{nik}")
    public ResponseEntity<PersonalData> getById(@PathVariable String nik) {
        Optional<PersonalData> data = repository.findById(nik);
        return data.map(ResponseEntity::ok).orElseGet(() -> ResponseEntity.notFound().build());
    }

    @PostMapping
    public ResponseEntity<PersonalData> create(@RequestBody PersonalData data) {
        if (repository.existsById(data.getNik())) {
            return ResponseEntity.badRequest().build(); // Already exists
        }
        return ResponseEntity.ok(repository.save(data));
    }

    @PutMapping("/{nik}")
    public ResponseEntity<PersonalData> update(@PathVariable String nik, @RequestBody PersonalData updatedData) {
        return repository.findById(nik)
                .map(existingData -> {
                    existingData.setNamaLengkap(updatedData.getNamaLengkap());
                    existingData.setJenisKelamin(updatedData.getJenisKelamin());
                    existingData.setTanggalLahir(updatedData.getTanggalLahir());
                    existingData.setAlamat(updatedData.getAlamat());
                    existingData.setNegara(updatedData.getNegara());
                    return ResponseEntity.ok(repository.save(existingData));
                })
                .orElseGet(() -> ResponseEntity.notFound().build());
    }

    @DeleteMapping("/{nik}")
    public ResponseEntity<Void> delete(@PathVariable String nik) {
        if (repository.existsById(nik)) {
            repository.deleteById(nik);
            return ResponseEntity.ok().build();
        }
        return ResponseEntity.notFound().build();
    }
}
