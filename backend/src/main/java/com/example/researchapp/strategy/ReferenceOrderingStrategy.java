package com.example.researchapp.strategy;

import com.example.researchapp.model.ResearchReport;
import org.springframework.stereotype.Component;
import java.util.*;

@Component
public class ReferenceOrderingStrategy implements OrderingStrategy {
    @Override
    public List<ResearchReport> order(List<ResearchReport> reports) {
        Map<Long, List<Long>> adj = new HashMap<>();
        Map<Long, Integer> inDegree = new HashMap<>();
        Map<Long, ResearchReport> reportMap = new HashMap<>();

        for (ResearchReport report : reports) {
            reportMap.put(report.getId(), report);
            inDegree.putIfAbsent(report.getId(), 0);
            for (ResearchReport ref : report.getReferences()) {
                adj.computeIfAbsent(ref.getId(), k -> new ArrayList<>()).add(report.getId());
                inDegree.put(report.getId(), inDegree.getOrDefault(report.getId(), 0) + 1);
            }
        }

        Queue<Long> queue = new LinkedList<>();
        for (Long id : reportMap.keySet()) {
            if (inDegree.getOrDefault(id, 0) == 0) {
                queue.add(id);
            }
        }

        List<ResearchReport> result = new ArrayList<>();
        while (!queue.isEmpty()) {
            Long u = queue.poll();
            result.add(reportMap.get(u));

            if (adj.containsKey(u)) {
                for (Long v : adj.get(u)) {
                    inDegree.put(v, inDegree.get(v) - 1);
                    if (inDegree.get(v) == 0) {
                        queue.add(v);
                    }
                }
            }
        }

        // Add remaining nodes (cycles or disconnected)
        if (result.size() < reports.size()) {
            Set<Long> resultIds = new HashSet<>();
            for (ResearchReport r : result) resultIds.add(r.getId());
            for (ResearchReport r : reports) {
                if (!resultIds.contains(r.getId())) {
                    result.add(r);
                }
            }
        }

        return result;
    }
}
