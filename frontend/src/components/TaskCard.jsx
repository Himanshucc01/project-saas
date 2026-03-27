import { useState } from 'react';

export const TaskCard = ({ 
  task, 
  onEdit, 
  onDelete,
  onStatusChange,
  isDragging = false 
}) => {
  const [showMenu, setShowMenu] = useState(false);

  const getPriorityColor = (priority) => {
    const colors = {
      high: 'bg-error/20 text-error',
      medium: 'bg-warning/20 text-warning',
      low: 'bg-primary/20 text-primary-400',
    };
    return colors[priority] || colors.medium;
  };

  const formatDate = (date) => {
    if (!date) return '';
    const d = new Date(date);
    return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  const isOverdue = task?.dueDate && new Date(task.dueDate) < new Date() && task.status !== 'done';

  return (
    <div
      className={`bg-dark-surface border border-dark-border rounded-lg p-4 cursor-grab active:cursor-grabbing transition-all duration-200 hover:shadow-md ${
        isDragging ? 'opacity-50' : ''
      }`}
      draggable
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-3">
        <div className="flex-1 min-w-0">
          <h4 className="font-semibold text-dark-text text-sm mb-1 line-clamp-2 hover:text-primary-400 transition-colors cursor-pointer">
            {task?.title || 'Untitled Task'}
          </h4>
          {task?.description && (
            <p className="text-xs text-dark-text-muted line-clamp-1">
              {task.description}
            </p>
          )}
        </div>
        <button
          onClick={(e) => {
            e.stopPropagation();
            setShowMenu(!showMenu);
          }}
          className="p-1 hover:bg-dark-bg rounded transition-colors relative flex-shrink-0"
        >
          <svg className="w-4 h-4 text-dark-text-muted" fill="currentColor" viewBox="0 0 20 20">
            <path d="M10.5 1.5H9.5V.5h1v1zm0 17H9.5v-1h1v1zm8-8.5v1h-1v-1h1zM1.5 10.5h1v-1h-1v1z" />
          </svg>

          {/* Quick Menu */}
          {showMenu && (
            <div className="absolute right-0 top-8 bg-dark-surface border border-dark-border rounded-lg shadow-lg z-40 w-32">
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onEdit?.(task);
                  setShowMenu(false);
                }}
                className="w-full text-left px-3 py-2 text-xs text-dark-text hover:bg-dark-bg transition-colors"
              >
                Edit
              </button>
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onDelete?.(task);
                  setShowMenu(false);
                }}
                className="w-full text-left px-3 py-2 text-xs text-error hover:bg-error/10 transition-colors border-t border-dark-border"
              >
                Delete
              </button>
            </div>
          )}
        </button>
      </div>

      {/* Priority Badge */}
      {task?.priority && (
        <div className="mb-3">
          <span className={`inline-block text-xs font-semibold px-2 py-1 rounded ${getPriorityColor(task.priority)}`}>
            {task.priority.charAt(0).toUpperCase() + task.priority.slice(1)}
          </span>
        </div>
      )}

      {/* Assignee and Due Date */}
      <div className="space-y-2 mb-3 border-t border-dark-border pt-3">
        {task?.assignee && (
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-full bg-gradient-to-br from-primary-500 to-secondary-600 flex items-center justify-center text-white text-xs font-bold">
              {task.assignee.charAt(0)}
            </div>
            <span className="text-xs text-dark-text-muted">{task.assignee}</span>
          </div>
        )}

        {task?.dueDate && (
          <div className={`flex items-center gap-2 ${isOverdue ? 'text-error' : 'text-dark-text-muted'}`}>
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
            </svg>
            <span className="text-xs font-medium">{formatDate(task.dueDate)}</span>
          </div>
        )}
      </div>

      {/* Subtasks Progress */}
      {task?.subtasks && task.subtasks.length > 0 && (
        <div className="mb-3">
          <div className="flex items-center justify-between text-xs mb-1">
            <span className="text-dark-text-muted">Subtasks</span>
            <span className="text-dark-text font-medium">
              {task.subtasks.filter((s) => s.completed).length}/{task.subtasks.length}
            </span>
          </div>
          <div className="h-1 bg-dark-bg rounded-full overflow-hidden">
            <div
              className="h-full bg-primary-500 transition-all duration-300"
              style={{
                width: `${(task.subtasks.filter((s) => s.completed).length / task.subtasks.length) * 100}%`,
              }}
            />
          </div>
        </div>
      )}

      {/* Tags */}
      {task?.tags && task.tags.length > 0 && (
        <div className="flex flex-wrap gap-1">
          {task.tags.slice(0, 2).map((tag, idx) => (
            <span
              key={idx}
              className="text-xs px-2 py-0.5 bg-dark-bg text-dark-text-muted rounded truncate"
            >
              {tag}
            </span>
          ))}
          {task.tags.length > 2 && (
            <span className="text-xs px-2 py-0.5 text-dark-text-muted">
              +{task.tags.length - 2}
            </span>
          )}
        </div>
      )}
    </div>
  );
};

export default TaskCard;
