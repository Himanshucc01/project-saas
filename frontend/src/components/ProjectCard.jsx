import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export const ProjectCard = ({ 
  project, 
  onEdit, 
  onDelete,
  onOpenSettings 
}) => {
  const navigate = useNavigate();
  const [showMenu, setShowMenu] = useState(false);

  const getStatusBadgeColor = (status) => {
    const colors = {
      active: 'bg-success/20 text-success',
      completed: 'bg-primary/20 text-primary-400',
      on_hold: 'bg-warning/20 text-warning',
      archived: 'bg-dark-border/50 text-dark-text-muted',
    };
    return colors[status] || colors.active;
  };

  const getProgressColor = (progress) => {
    if (progress < 33) return 'bg-error';
    if (progress < 66) return 'bg-warning';
    return 'bg-success';
  };

  const membersDisplay = project?.members?.slice(0, 3) || [];
  const remainingMembers = (project?.members?.length || 0) - 3;

  const handleCardClick = () => {
    navigate(`/project/${project._id || project.id}`);
  };

  return (
    <div className="bg-dark-surface border border-dark-border rounded-xl overflow-hidden hover:border-primary-500 transition-all duration-300 hover:shadow-lg group cursor-pointer">
      {/* Header with gradient background */}
      <div className="h-32 bg-gradient-to-br from-primary-600/80 to-secondary-600/80 relative overflow-hidden" onClick={handleCardClick}>
        <div className="absolute inset-0 opacity-10" style={{
          backgroundImage: 'url("data:image/svg+xml,%3Csvg width="40" height="40" viewBox="0 0 40 40"%3E%3Cpath d="M0 0h40v40H0z" fill="none"/%3E%3Cpath d="M0 0h20v20H0zM20 20h20v20H20z" fill="%23fff" opacity="0.1"/%3E%3C/svg%3E")'
        }} />
        <div className="absolute top-4 right-4">
          <button
            onClick={(e) => {
              e.stopPropagation();
              setShowMenu(!showMenu);
            }}
            className="p-2 bg-white/20 backdrop-blur-sm rounded-lg hover:bg-white/30 transition-colors"
          >
            <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
              <path d="M10.5 1.5H9.5V.5h1v1zm0 17H9.5v-1h1v1zm8-8.5v1h-1v-1h1zM1.5 10.5h1v-1h-1v1z" />
            </svg>
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="p-5 space-y-4" onClick={handleCardClick}>
        {/* Title and Status */}
        <div>
          <h3 className="text-lg font-bold text-dark-text mb-2 line-clamp-2 group-hover:text-primary-400 transition-colors">
            {project?.name || 'Untitled Project'}
          </h3>
          <span className={`inline-block text-xs font-semibold px-2.5 py-1 rounded-full ${getStatusBadgeColor(project?.status || 'active')}`}>
            {project?.status?.replace('_', ' ').charAt(0).toUpperCase() + project?.status?.replace('_', ' ').slice(1) || 'Active'}
          </span>
        </div>

        {/* Description */}
        {project?.description && (
          <p className="text-sm text-dark-text-muted line-clamp-2">
            {project.description}
          </p>
        )}

        {/* Progress Bar */}
        <div>
          <div className="flex items-center justify-between mb-2">
            <span className="text-xs font-medium text-dark-text-muted">Progress</span>
            <span className="text-xs font-bold text-dark-text">{project?.progress || 0}%</span>
          </div>
          <div className="h-2 bg-dark-bg rounded-full overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-300 ${getProgressColor(project?.progress || 0)}`}
              style={{ width: `${project?.progress || 0}%` }}
            />
          </div>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-3 gap-3 pt-2 border-t border-dark-border">
          <div className="text-center">
            <p className="text-xs text-dark-text-muted">Tasks</p>
            <p className="text-lg font-bold text-primary-400">{project?.taskCount || 0}</p>
          </div>
          <div className="text-center">
            <p className="text-xs text-dark-text-muted">Members</p>
            <p className="text-lg font-bold text-secondary-400">{project?.members?.length || 0}</p>
          </div>
          <div className="text-center">
            <p className="text-xs text-dark-text-muted">Due</p>
            <p className="text-xs font-semibold text-dark-text-muted">{project?.dueDate ? new Date(project.dueDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) : 'N/A'}</p>
          </div>
        </div>

        {/* Team Members */}
        {project?.members && project.members.length > 0 && (
          <div className="flex items-center gap-2 pt-2 border-t border-dark-border">
            <span className="text-xs text-dark-text-muted">Team:</span>
            <div className="flex items-center -space-x-2">
              {membersDisplay.map((member, idx) => (
                <div
                  key={idx}
                  className="w-6 h-6 rounded-full bg-gradient-to-br from-primary-500 to-secondary-600 flex items-center justify-center text-white text-xs font-bold border border-dark-border"
                  title={member.name || 'Member'}
                >
                  {member.name?.charAt(0) || 'M'}
                </div>
              ))}
              {remainingMembers > 0 && (
                <div className="w-6 h-6 rounded-full bg-dark-border flex items-center justify-center text-dark-text-muted text-xs font-bold">
                  +{remainingMembers}
                </div>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Action Menu */}
      {showMenu && (
        <div className="absolute top-12 right-4 bg-dark-surface border border-dark-border rounded-lg shadow-lg z-50">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onEdit?.(project);
              setShowMenu(false);
            }}
            className="w-full text-left px-4 py-2 text-sm text-dark-text hover:bg-dark-bg transition-colors"
          >
            Edit Project
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onOpenSettings?.(project);
              setShowMenu(false);
            }}
            className="w-full text-left px-4 py-2 text-sm text-dark-text hover:bg-dark-bg transition-colors"
          >
            Settings
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onDelete?.(project);
              setShowMenu(false);
            }}
            className="w-full text-left px-4 py-2 text-sm text-error hover:bg-error/10 transition-colors border-t border-dark-border"
          >
            Delete
          </button>
        </div>
      )}
    </div>
  );
};

export default ProjectCard;
