import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { reportApi } from '../api/api';
import { useUser } from '../context/UserContext';

const ReportsPage = () => {
  const [reports, setReports] = useState([]);
  const [search, setSearch] = useState('');
  const { user } = useUser();

  const loadReports = async () => {
    const res = await reportApi.getAll();
    setReports(res.data);
  };

  useEffect(() => {
    loadReports();
  }, []);

  const handleSearch = async (e) => {
    e.preventDefault();
    const res = await reportApi.search(search);
    setReports(res.data);
  };

  return (
    <div style={{ padding: '2rem' }}>
      <h1>Research Reports</h1>
      <form onSubmit={handleSearch} style={{ marginBottom: '1rem' }}>
        <input
          type="text"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search reports..."
        />
        <button type="submit">Search</button>
      </form>

      {user.role === 'RESEARCHER' && (
        <Link to="/reports/new"><button style={{ marginBottom: '1rem' }}>Draft New Report</button></Link>
      )}

      <button onClick={async () => { await reportApi.triggerBatch(); loadReports(); }}>Run Batch Tagging</button>

      <div style={{ display: 'grid', gap: '1rem' }}>
        {reports.map(report => (
          <div key={report.id} style={{ border: '1px solid #ccc', padding: '1rem' }}>
            <h3>{report.title}</h3>
            <p><strong>Author:</strong> {report.author?.username}</p>
            <p>{report.abstractText?.substring(0, 200)}...</p>
            <div>
              {report.tags?.map(tag => (
                <span key={tag} style={{ background: '#ddd', padding: '2px 5px', marginRight: '5px', borderRadius: '3px' }}>{tag}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ReportsPage;
