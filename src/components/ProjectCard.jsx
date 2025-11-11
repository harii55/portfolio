import { ExternalLink, Star } from 'lucide-react';

const ProjectCard = ({ project }) => {
  return (
    <div className="card">
      {project.featured && (
        <div className="card-badge">Featured</div>
      )}

      <div className="card-header">
        <h3 className="card-title">{project.title}</h3>
      </div>

      <p className="card-description">{project.description}</p>

      <div className="card-tags">
        {project.tags.map((tag, i) => (
          <span key={i} className="card-tag">{tag}</span>
        ))}
      </div>

      <div className="card-footer">
        {project.status && (
          <span className="card-status">{project.status}</span>
        )}
        {project.stars !== undefined && (
          <div className="card-stars">
            <Star size={14} fill="currentColor" />
            <span>{project.stars}</span>
          </div>
        )}
      </div>

      <a
        href={project.github}
        target="_blank"
        rel="noopener noreferrer"
        className="card-link"
      >
        <span>{project.isWebsite ? 'Visit Website' : 'View on GitHub'}</span>
        <ExternalLink size={16} />
      </a>
    </div>
  );
};

export default ProjectCard;
