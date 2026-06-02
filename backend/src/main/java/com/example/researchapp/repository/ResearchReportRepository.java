package com.example.researchapp.repository;

import com.example.researchapp.model.ResearchReport;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import java.util.List;

public interface ResearchReportRepository extends JpaRepository<ResearchReport, Long> {
    List<ResearchReport> findByPublishedTrue();

    @Query("SELECT r FROM ResearchReport r WHERE r.published = true AND (LOWER(r.title) LIKE LOWER(CONCAT('%', :query, '%')) OR LOWER(r.abstractText) LIKE LOWER(CONCAT('%', :query, '%')))")
    List<ResearchReport> searchPublishedReports(String query);

    @Query("SELECT r FROM ResearchReport r JOIN r.tags t WHERE t = :tag")
    List<ResearchReport> findByTag(String tag);
}
