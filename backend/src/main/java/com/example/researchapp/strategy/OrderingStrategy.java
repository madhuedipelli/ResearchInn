package com.example.researchapp.strategy;

import com.example.researchapp.model.ResearchReport;
import java.util.List;

public interface OrderingStrategy {
    List<ResearchReport> order(List<ResearchReport> reports);
}
