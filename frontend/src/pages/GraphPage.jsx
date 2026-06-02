import React, { useEffect, useState } from 'react';
import ReactFlow, { Background, Controls } from 'reactflow';
import 'reactflow/dist/style.css';
import { reportApi } from '../api/api';

const GraphPage = () => {
  const [nodes, setNodes] = useState([]);
  const [edges, setEdges] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      const res = await reportApi.getAll();
      const reports = res.data;

      const newNodes = reports.map((r, index) => ({
        id: r.id.toString(),
        data: { label: r.title },
        position: { x: Math.random() * 400, y: index * 100 },
      }));

      const newEdges = [];
      reports.forEach(r => {
        r.references?.forEach(ref => {
          newEdges.push({
            id: `e${ref.id}-${r.id}`,
            source: ref.id.toString(),
            target: r.id.toString(),
            animated: true,
          });
        });
      });

      setNodes(newNodes);
      setEdges(newEdges);
    };

    fetchData();
  }, []);

  return (
    <div style={{ width: '100vw', height: '80vh', padding: '2rem' }}>
      <h1>Research Dependency Graph</h1>
      <div style={{ width: '100%', height: '100%', border: '1px solid #ccc' }}>
        <ReactFlow nodes={nodes} edges={edges}>
          <Background />
          <Controls />
        </ReactFlow>
      </div>
    </div>
  );
};

export default GraphPage;
