import React, { useState, useEffect } from 'react';
import { projectApi } from '../api/api';
import { useUser } from '../context/UserContext';

const ProjectsPage = () => {
  const [projects, setProjects] = useState([]);
  const { user } = useUser();
  const [showCreate, setShowCreate] = useState(false);
  const [newProject, setNewProject] = useState({
    title: '',
    problemStatement: '',
    industry: '',
    requiredSkills: '',
    isPublic: true
  });

  const loadProjects = async () => {
    const res = await projectApi.getAll();
    setProjects(res.data);
  };

  useEffect(() => {
    loadProjects();
  }, []);

  const handleCreate = async (e) => {
    e.preventDefault();
    await projectApi.create({ ...newProject, owner: { id: user.id } });
    setShowCreate(false);
    loadProjects();
  };

  const handleApply = async (projectId) => {
    const motivation = prompt("Why do you want to join this project?");
    if (motivation) {
      await projectApi.apply(projectId, { applicant: { id: user.id }, motivation });
      alert("Application sent!");
    }
  };

  return (
    <div style={{ padding: '2rem' }}>
      <h1>Actionable Projects</h1>

      {user.role === 'RESEARCHER' && (
        <button onClick={() => setShowCreate(!showCreate)}>
          {showCreate ? 'Cancel' : 'Propose New Project'}
        </button>
      )}

      {showCreate && (
        <form onSubmit={handleCreate} style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', marginTop: '1rem', border: '1px solid #ccc', padding: '1rem' }}>
          <h3>New Project (SIH Style)</h3>
          <input placeholder="Title" onChange={e => setNewProject({...newProject, title: e.target.value})} required />
          <textarea placeholder="Problem Statement" onChange={e => setNewProject({...newProject, problemStatement: e.target.value})} required />
          <input placeholder="Industry / Domain" onChange={e => setNewProject({...newProject, industry: e.target.value})} />
          <input placeholder="Required Skills (comma separated)" onChange={e => setNewProject({...newProject, requiredSkills: e.target.value})} />
          <label>
            <input type="checkbox" checked={newProject.isPublic} onChange={e => setNewProject({...newProject, isPublic: e.target.checked})} /> Public Project
          </label>
          <button type="submit">Create</button>
        </form>
      )}

      <div style={{ display: 'grid', gap: '1rem', marginTop: '1rem' }}>
        {projects.map(project => (
          <div key={project.id} style={{ border: '1px solid #ccc', padding: '1rem' }}>
            <h3>{project.title}</h3>
            <p><strong>Industry:</strong> {project.industry}</p>
            <p><strong>Problem:</strong> {project.problemStatement}</p>
            <p><strong>Skills:</strong> {project.requiredSkills}</p>
            <button onClick={() => handleApply(project.id)}>Apply to Project</button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ProjectsPage;
