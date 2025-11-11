import { useState, useEffect } from 'react';
import ProjectCard from './ProjectCard';
import { fetchGitHubProjects } from '../services/githubService';

const Projects = () => {
  const [filter, setFilter] = useState('All');
  const [projects, setProjects] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadProjects = async () => {
      const data = await fetchGitHubProjects();
      setProjects(data);
      setLoading(false);
    };
    loadProjects();
  }, []);

  const allTags = ['All', ...new Set(projects.flatMap(p => p.tags))];
  
  const filteredProjects = filter === 'All' 
    ? projects 
    : projects.filter(p => p.tags.includes(filter));

  return (
    <section id="projects" className="section">
      <div className="section-container">
        <div className="section-header">
          <h2 className="section-title">My Projects</h2>
          <p className="section-description">
            A collection of projects I've been working on—from real-time chat applications to AI-powered backends.
          </p>
          <p className="section-meta">
            Showing {filteredProjects.length} repositories
          </p>
        </div>

        <div className="filter-container">
          {allTags.map(tag => (
            <button
              key={tag}
              onClick={() => setFilter(tag)}
              className={`filter-btn ${filter === tag ? 'active' : ''}`}
            >
              {tag}
            </button>
          ))}
        </div>

        {loading ? (
          <div className="loading-text">Loading projects...</div>
        ) : (
          <div className="grid">
            {filteredProjects.map((project, index) => (
              <ProjectCard key={index} project={project} />
            ))}
          </div>
        )}
      </div>
    </section>
  );
};

export default Projects;
