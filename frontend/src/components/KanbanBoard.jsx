import { useState } from 'react';
import TaskCard from './TaskCard';

export const KanbanBoard = ({ 
  tasks = [], 
  onTaskUpdate,
  onTaskDelete,
  onTaskEdit,
  loading = false 
}) => {
  const [draggedTask, setDraggedTask] = useState(null);
  const [draggedFrom, setDraggedFrom] = useState(null);

  const columns = [
    { id: 'todo', title: 'To Do', color: 'from-slate-500' },
    { id: 'in_progress', title: 'In Progress', color: 'from-blue-500' },
    { id: 'review', title: 'Review', color: 'from-purple-500' },
    { id: 'done', title: 'Done', color: 'from-green-500' },
  ];

  const groupedTasks = columns.reduce((acc, col) => {
    acc[col.id] = tasks.filter((task) => task.status === col.id);
    return acc;
  }, {});

  const handleDragStart = (e, task, columnId) => {
    setDraggedTask(task);
    setDraggedFrom(columnId);
    e.dataTransfer.effectAllowed = 'move';
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.dataTransfer.dropEffect = 'move';
  };

  const handleDrop = async (e, columnId) => {
    e.preventDefault();
    
    if (!draggedTask || draggedFrom === columnId) {
      setDraggedTask(null);
      setDraggedFrom(null);
      return;
    }

    // Update task status
    const updatedTask = { ...draggedTask, status: columnId };
    await onTaskUpdate?.(updatedTask);

    setDraggedTask(null);
    setDraggedFrom(null);
  };

  const handleDragEnd = () => {
    setDraggedTask(null);
    setDraggedFrom(null);
  };

  return (
    <div className="bg-dark-bg rounded-xl p-6">
      {/* Header */}
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-dark-text mb-2">Tasks</h2>
        <p className="text-dark-text-muted">
          {tasks.length} task{tasks.length !== 1 ? 's' : ''} in total
        </p>
      </div>

      {/* Kanban Board */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 overflow-x-auto">
        {columns.map((column) => (
          <div
            key={column.id}
            className="flex flex-col min-w-0"
            onDragOver={handleDragOver}
            onDrop={(e) => handleDrop(e, column.id)}
            onDragEnd={handleDragEnd}
          >
            {/* Column Header */}
            <div className="mb-4">
              <div className="flex items-center gap-2 mb-2">
                <div className={`w-3 h-3 rounded-full bg-gradient-to-r ${column.color}`} />
                <h3 className="font-semibold text-dark-text">{column.title}</h3>
                <span className="ml-auto text-xs font-bold bg-dark-surface text-dark-text-muted px-2 py-1 rounded-full">
                  {groupedTasks[column.id].length}
                </span>
              </div>
            </div>

            {/* Tasks Container */}
            <div
              className="space-y-3 flex-1 min-h-96 bg-dark-surface/30 border-2 border-dashed border-dark-border rounded-lg p-3 transition-all duration-200"
              style={{
                borderColor:
                  draggedFrom && draggedFrom !== column.id && draggedTask
                    ? 'var(--color-primary)'
                    : 'var(--color-border)',
              }}
            >
              {groupedTasks[column.id].length === 0 ? (
                <div className="flex items-center justify-center h-full">
                  <p className="text-dark-text-muted text-sm">No tasks</p>
                </div>
              ) : (
                groupedTasks[column.id].map((task) => (
                  <div
                    key={task._id || task.id}
                    draggable
                    onDragStart={(e) => handleDragStart(e, task, column.id)}
                    onDragEnd={handleDragEnd}
                  >
                    <TaskCard
                      task={task}
                      onEdit={onTaskEdit}
                      onDelete={onTaskDelete}
                      isDragging={draggedTask?._id === task._id || draggedTask?.id === task.id}
                    />
                  </div>
                ))
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {tasks.length === 0 && !loading && (
        <div className="flex items-center justify-center py-12">
          <div className="text-center">
            <svg className="w-16 h-16 mx-auto text-dark-text-muted mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
            </svg>
            <h3 className="text-lg font-semibold text-dark-text mb-2">No Tasks Yet</h3>
            <p className="text-dark-text-muted">Create your first task to get started</p>
          </div>
        </div>
      )}

      {/* Loading State */}
      {loading && (
        <div className="flex items-center justify-center py-12">
          <div className="text-center">
            <svg className="w-8 h-8 mx-auto animate-spin text-primary-500 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
            </svg>
            <p className="text-dark-text-muted">Loading tasks...</p>
          </div>
        </div>
      )}
    </div>
  );
};

export default KanbanBoard;
