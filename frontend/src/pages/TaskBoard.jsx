import { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import KanbanBoard from '../components/KanbanBoard';
import Button from '../components/common/Button';
import Modal from '../components/common/Modal';
import Input from '../components/common/Input';
import Toast from '../components/common/Toast';
import useToast from '../hooks/useToast';
import Spinner from '../components/common/Spinner';

export default function TaskBoard() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { toasts, removeToast, error: showError, success: showSuccess } = useToast();

  const [tasks, setTasks] = useState([]);
  const [project, setProject] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const [formData, setFormData] = useState({
    title: '',
    description: '',
    priority: 'medium',
    dueDate: '',
    assignee: '',
  });
  const [formErrors, setFormErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  const token = localStorage.getItem('token');

  useEffect(() => {
    if (!token) {
      navigate('/');
      return;
    }
    fetchTaskBoardData();
  }, [id, token]);

  const fetchTaskBoardData = async () => {
    try {
      setLoading(true);
      const [projectRes, tasksRes] = await Promise.all([
        fetch(`http://localhost:5000/api/projects/${id}`, {
          headers: { 'Authorization': `Bearer ${token}` },
        }),
        fetch(`http://localhost:5000/api/tasks/project/${id}`, {
          headers: { 'Authorization': `Bearer ${token}` },
        }),
      ]);

      if (projectRes.ok) {
        const projectData = await projectRes.json();
        setProject(projectData);
      }

      if (tasksRes.ok) {
        const tasksData = await tasksRes.json();
        setTasks(tasksData || []);
      }

      setLoading(false);
    } catch (error) {
      showError('Failed to load task board');
      console.error(error);
      setLoading(false);
    }
  };

  const validateForm = () => {
    const errors = {};
    if (!formData.title.trim()) {
      errors.title = 'Task title is required';
    }
    setFormErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const handleCreateTask = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;

    setSubmitting(true);
    try {
      const res = await fetch('http://localhost:5000/api/tasks', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({
          title: formData.title,
          description: formData.description,
          project: id,
          priority: formData.priority,
          dueDate: formData.dueDate,
          assignee: formData.assignee,
          status: 'todo',
        }),
      });

      if (res.ok) {
        showSuccess('Task created successfully!');
        setFormData({
          title: '',
          description: '',
          priority: 'medium',
          dueDate: '',
          assignee: '',
        });
        setIsModalOpen(false);
        await fetchTaskBoardData();
      } else {
        showError('Failed to create task');
      }
    } catch (error) {
      showError('Error creating task');
      console.error(error);
    } finally {
      setSubmitting(false);
    }
  };

  const handleTaskUpdate = async (updatedTask) => {
    try {
      const res = await fetch(`http://localhost:5000/api/tasks/${updatedTask._id || updatedTask.id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({ status: updatedTask.status }),
      });

      if (res.ok) {
        showSuccess('Task status updated');
        await fetchTaskBoardData();
      } else {
        showError('Failed to update task');
      }
    } catch (error) {
      showError('Error updating task');
      console.error(error);
    }
  };

  const handleTaskDelete = async (task) => {
    if (!window.confirm(`Are you sure you want to delete "${task.title}"?`)) return;

    try {
      const res = await fetch(`http://localhost:5000/api/tasks/${task._id || task.id}`, {
        method: 'DELETE',
        headers: { 'Authorization': `Bearer ${token}` },
      });

      if (res.ok) {
        showSuccess('Task deleted successfully');
        setTasks(tasks.filter((t) => (t._id || t.id) !== (task._id || task.id)));
      } else {
        showError('Failed to delete task');
      }
    } catch (error) {
      showError('Error deleting task');
      console.error(error);
    }
  };

  if (loading) {
    return (
      <div className="h-screen bg-dark-bg flex items-center justify-center">
        <div className="flex flex-col items-center gap-4">
          <Spinner size="lg" className="text-primary-500" />
          <p className="text-dark-text-muted">Loading task board...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="h-screen flex flex-col bg-dark-bg">
      {/* Toast Notifications */}
      <div className="fixed bottom-4 right-4 space-y-2 z-50">
        {toasts.map((toast) => (
          <Toast
            key={toast.id}
            message={toast.message}
            type={toast.type}
            onClose={() => removeToast(toast.id)}
          />
        ))}
      </div>

      {/* Navbar */}
      <Navbar user={{}} notifications={[]} />

      <div className="flex flex-1 overflow-hidden">
        {/* Sidebar */}
        <Sidebar isOpen={true} />

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto">
          <div className="p-8">
            {/* Header */}
            <div className="flex items-start justify-between gap-4 mb-8">
              <div>
                <h1 className="text-3xl font-bold text-dark-text mb-2">
                  {project?.name} - Task Board
                </h1>
                <p className="text-dark-text-muted">
                  Manage and organize your project tasks
                </p>
              </div>
              <div className="flex gap-2">
                <Button
                  variant="secondary"
                  onClick={() => navigate(`/project/${id}`)}
                >
                  Back to Project
                </Button>
                <Button variant="primary" onClick={() => setIsModalOpen(true)}>
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
                  </svg>
                  New Task
                </Button>
              </div>
            </div>

            {/* Kanban Board */}
            <KanbanBoard
              tasks={tasks}
              onTaskUpdate={handleTaskUpdate}
              onTaskDelete={handleTaskDelete}
              onTaskEdit={(task) => console.log('Edit task:', task)}
              loading={false}
            />
          </div>
        </main>
      </div>

      {/* Create Task Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        title="Create New Task"
        size="md"
        footer={
          <>
            <Button variant="secondary" onClick={() => setIsModalOpen(false)}>
              Cancel
            </Button>
            <Button
              variant="primary"
              onClick={handleCreateTask}
              loading={submitting}
              disabled={submitting}
            >
              Create Task
            </Button>
          </>
        }
      >
        <form onSubmit={handleCreateTask} className="space-y-4">
          <Input
            label="Task Title"
            type="text"
            placeholder="What needs to be done?"
            value={formData.title}
            onChange={(e) => setFormData({ ...formData, title: e.target.value })}
            error={formErrors.title}
          />
          <div>
            <label className="block text-sm font-medium text-dark-text mb-2">Description</label>
            <textarea
              placeholder="Add task details..."
              value={formData.description}
              onChange={(e) => setFormData({ ...formData, description: e.target.value })}
              rows="3"
              className="w-full px-3 py-2 bg-dark-bg border border-dark-border rounded-md text-dark-text placeholder-dark-text-muted focus:outline-none focus:ring-2 focus:ring-primary-500 resize-none"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-dark-text mb-2">Priority</label>
              <select
                value={formData.priority}
                onChange={(e) => setFormData({ ...formData, priority: e.target.value })}
                className="w-full px-3 py-2 bg-dark-bg border border-dark-border rounded-md text-dark-text focus:outline-none focus:ring-2 focus:ring-primary-500"
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-dark-text mb-2">Due Date</label>
              <input
                type="date"
                value={formData.dueDate}
                onChange={(e) => setFormData({ ...formData, dueDate: e.target.value })}
                className="w-full px-3 py-2 bg-dark-bg border border-dark-border rounded-md text-dark-text focus:outline-none focus:ring-2 focus:ring-primary-500"
              />
            </div>
          </div>
        </form>
      </Modal>
    </div>
  );
}
