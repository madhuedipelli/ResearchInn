package com.example.researchapp.service;

import com.example.researchapp.model.ResearchReport;
import org.springframework.stereotype.Service;

@Service
public class PlagiarismService {
    public boolean checkPlagiarism(ResearchReport report) {
        // Stub: Always returns true (no plagiarism) for MVP
        return true;
    }
}
