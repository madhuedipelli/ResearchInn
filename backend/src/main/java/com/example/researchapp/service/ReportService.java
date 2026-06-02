package com.example.researchapp.service;

import com.example.researchapp.model.ResearchReport;
import com.example.researchapp.repository.ResearchReportRepository;
import com.example.researchapp.strategy.OrderingStrategy;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
@RequiredArgsConstructor
public class ReportService {
    private final ResearchReportRepository reportRepository;
    private final PlagiarismService plagiarismService;
    private final OrderingStrategy orderingStrategy;

    public ResearchReport saveReport(ResearchReport report) {
        if (plagiarismService.checkPlagiarism(report)) {
            return reportRepository.save(report);
        }
        throw new RuntimeException("Plagiarism check failed");
    }

    public List<ResearchReport> getAllPublishedReports() {
        return reportRepository.findByPublishedTrue();
    }

    public List<ResearchReport> getOrderedReports() {
        return orderingStrategy.order(reportRepository.findByPublishedTrue());
    }

    public List<ResearchReport> searchReports(String query) {
        return reportRepository.searchPublishedReports(query);
    }
}
