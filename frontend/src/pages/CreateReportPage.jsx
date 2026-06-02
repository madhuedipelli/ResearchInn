import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { reportApi } from '../api/api';
import { useUser } from '../context/UserContext';

const CreateReportPage = () => {
  const { user } = useUser();
  const navigate = useNavigate();
  const [reports, setReports] = useState([]);
  const [formData, setFormData] = useState({
    title: '',
    abstractText: '',
    introduction: '',
    methodology: '',
    results: '',
    discussion: '',
    conclusions: '',
    recommendations: '',
    appendices: '',
    published: false,
    references: []
  });

  useEffect(() => {
    reportApi.getAll().then(res => setReports(res.data));
  }, []);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleReferenceChange = (reportId) => {
    const id = parseInt(reportId);
    setFormData(prev => {
      const exists = prev.references.some(r => r.id === id);
      if (exists) {
        return { ...prev, references: prev.references.filter(r => r.id !== id) };
      } else {
        return { ...prev, references: [...prev.references, { id }] };
      }
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await reportApi.create({ ...formData, author: { id: user.id } });
    navigate('/reports');
  };

  return (
    <div style={{ padding: '2rem' }}>
      <h1>Draft Research Report</h1>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
        <input name="title" placeholder="Title" onChange={handleChange} required />
        <textarea name="abstractText" placeholder="Abstract" onChange={handleChange} />
        <textarea name="introduction" placeholder="Introduction" onChange={handleChange} />
        <textarea name="methodology" placeholder="Methodology" onChange={handleChange} />
        <textarea name="results" placeholder="Results" onChange={handleChange} />
        <textarea name="discussion" placeholder="Discussion" onChange={handleChange} />
        <textarea name="conclusions" placeholder="Conclusions" onChange={handleChange} />
        <textarea name="recommendations" placeholder="Recommendations" onChange={handleChange} />
        <textarea name="appendices" placeholder="Appendices" onChange={handleChange} />

        <div>
          <h4>References</h4>
          {reports.map(r => (
            <div key={r.id}>
              <input
                type="checkbox"
                id={`ref-${r.id}`}
                onChange={() => handleReferenceChange(r.id)}
              />
              <label htmlFor={`ref-${r.id}`}>{r.title}</label>
            </div>
          ))}
        </div>

        <label>
          <input type="checkbox" name="published" onChange={handleChange} /> Publish immediately
        </label>

        <button type="submit">Save Report</button>
      </form>
    </div>
  );
};

export default CreateReportPage;
