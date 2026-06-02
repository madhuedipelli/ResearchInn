package com.example.researchapp.controller;

import com.example.researchapp.model.ResearchReport;
import com.example.researchapp.service.ReportService;
import com.example.researchapp.service.BatchJobService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/reports")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class ReportController {
    private final ReportService reportService;
    private final BatchJobService batchJobService;

    @PostMapping
    public ResponseEntity<ResearchReport> createReport(@RequestBody ResearchReport report) {
        return ResponseEntity.ok(reportService.saveReport(report));
    }

    @GetMapping
    public ResponseEntity<List<ResearchReport>> getAllReports() {
        return ResponseEntity.ok(reportService.getAllPublishedReports());
    }

    @GetMapping("/ordered")
    public ResponseEntity<List<ResearchReport>> getOrderedReports() {
        return ResponseEntity.ok(reportService.getOrderedReports());
    }

    @GetMapping("/search")
    public ResponseEntity<List<ResearchReport>> search(@RequestParam String q) {
        return ResponseEntity.ok(reportService.searchReports(q));
    }

    @PostMapping("/batch-process")
    public ResponseEntity<Void> triggerBatch() {
        batchJobService.runTaggingAndIndexing();
        return ResponseEntity.ok().build();
    }
}
