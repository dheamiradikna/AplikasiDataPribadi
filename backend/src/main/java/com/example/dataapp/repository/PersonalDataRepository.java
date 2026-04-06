package com.example.dataapp.repository;

import com.example.dataapp.model.PersonalData;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface PersonalDataRepository extends JpaRepository<PersonalData, String> {
    List<PersonalData> findByNamaLengkapContainingIgnoreCaseOrNikContainingIgnoreCase(String nama, String nik);
}
