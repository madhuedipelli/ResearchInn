package com.example.researchapp.service;

import com.example.researchapp.model.ResearchReport;
import com.example.researchapp.repository.ResearchReportRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Set;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class BatchJobService {
    private final ResearchReportRepository reportRepository;

    public void runTaggingAndIndexing() {
        List<ResearchReport> reports = reportRepository.findAll();
        for (ResearchReport report : reports) {
            // Simple keyword extraction for tagging MVP
            Set<String> autoTags = extractTags(report.getAbstractText());
            report.getTags().addAll(autoTags);
            reportRepository.save(report);
        }
    }

    private Set<String> extractTags(String text) {
        if (text == null) return Set.of();
        // Mock logic: pick words longer than 5 chars as tags
        return Set.of(text.toLowerCase().split("\\W+")).stream()
                .filter(word -> word.length() > 5)
                .limit(5)
                .collect(Collectors.toSet());
    }
}
