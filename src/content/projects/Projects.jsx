import React from 'react';
import './Projects.scss';

import OpenInNewIcon from '@mui/icons-material/OpenInNew';
import PlayCircleOutlineIcon from '@mui/icons-material/PlayCircleOutline';

import { useContent, useUiText } from '../../utils/contentContext';
import { imageUrl } from '../../lib/sanity';

function ProjectCard({ project, labels, asListItem = false }) {
  const wrapperClass = asListItem ? 'project-item' : 'special-project-item';
  const image = imageUrl(project.image, 320);

  const viewUrl = project.projectUrl || project.videoUrl;

  const content = (
    <>
      <div className="project-details">
        <div className="project-title">{project.title}</div>
        <div className="project-description">{project.description}</div>
        <div className="project-stack">{labels.stackPrefix}{project.stack}</div>
      </div>
      <div className="project-actions">
        {image && (
          <div className="project-image-container">
            <img src={image} alt="" className="project-image" />
          </div>
        )}
        {viewUrl && (
          <a
            href={viewUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="view-button"
            aria-label={`${labels.viewButtonLabel || 'View'} ${project.title}`}
          >
            {labels.viewButtonLabel || 'View'} <OpenInNewIcon className="button-icon" />
          </a>
        )}
        {project.videoUrl && project.videoUrl !== viewUrl && (
          <a
            href={project.videoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="view-button"
            aria-label={`${labels.demoButtonLabel} for ${project.title}`}
          >
            {labels.demoButtonLabel} <PlayCircleOutlineIcon className="button-icon" />
          </a>
        )}
      </div>
      {project.details?.length > 0 && (
        <details className="project-notes">
          <summary>{labels.detailsLabel || 'Project details'}</summary>
          <ul>
            {project.details.slice(0, 2).map(detail => <li key={detail}>{detail}</li>)}
          </ul>
        </details>
      )}
    </>
  );

  if (asListItem) {
    return <li className={wrapperClass}>{content}</li>;
  }

  return <div className={wrapperClass}>{content}</div>;
}

export default function ProjectsCard() {
  const { projects } = useContent();
  const labels = useUiText().projects;

  const specialProject = projects.find((project) => project.featured);
  const otherProjects = projects.filter((project) => !project.featured);

  return (
    <div className="projects-container">
      {specialProject && <ProjectCard project={specialProject} labels={labels} />}

      {labels.hint && <p className="more-info-text">{labels.hint}</p>}

      <ul className="projects-list">
        {otherProjects.map(project => (
          <ProjectCard key={project._id} project={project} labels={labels} asListItem />
        ))}
      </ul>
    </div>
  );
}
